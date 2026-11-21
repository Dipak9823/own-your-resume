# AI Coding Agent Instructions for own-your-resume-ui

## Project Overview

**own-your-resume-ui** is a React-based resume builder with a multi-section editor interface. Users edit resume sections (Personal Info, Contact, Work Experience, Education, Skills, Projects, Achievements, Languages) through a tabbed sidebar interface, which updates Redux state. The editor displays a live preview using a paginated resume template system.

**Tech Stack**: React 18, TypeScript, Redux Toolkit, Create React App, FontAwesome icons

---

## Architecture & Data Flow

### Redux Store Structure
- **Location**: [src/store/](src/store/)
- **Pattern**: Feature-based slicing using Redux Toolkit
- Each resume section has a dedicated slice (e.g., `headerSlice`, `educationSlice`)
- **Hooks**: Use typed hooks from [src/store/root.ts](src/store/root.ts):
  - `useAppDispatch()` for dispatching actions
  - `useAppSelector()` for selecting state (properly typed)

**Example slices**:
- [src/store/header/headerSlice.ts](src/store/header/headerSlice.ts) - Basic pattern: `setHeader`, `setHeaderField`, `resetHeader` actions
- Each slice defines a data type interface (e.g., `HeaderType`, `AchievementsDataType`)

### Component Organization

**Three-tier structure**:
1. **Pages** ([src/pages/](src/pages/)) - Route/screen containers
   - [src/pages/editor/index.tsx](src/pages/editor/index.tsx) - Main editor page with sidebar + section editing
   - Login/Registration pages follow similar patterns

2. **Components** ([src/component/](src/component/)) - Feature-specific UI blocks
   - Each section component (e.g., `achievements`, `education`, `workExperience`) manages its own local state with `useState`
   - **Note**: Components currently use local state, not Redux directly (potential future refactor)
   - Component data types exported from index.tsx (e.g., `AchievementsDataType`)

3. **Common/Shared Components** ([src/common/](src/common/)) - Reusable UI elements
   - `inputField/` - Text input with label/placeholder
   - `divInput/` - ContentEditable div input variant
   - `addDeleteButton/`, `deleteButton/`, `addProjectButton/` - Action buttons
   - `startEndDateField/` - Date range input
   - `listAdder/`, `taskManager/` - List management utilities
   - `title/` - Section title rendering

### Resume Display System

**Template System** ([src/template/](src/template/)):
- [src/template/basic/ResumeTemplate.tsx](src/template/basic/ResumeTemplate.tsx) - Core pagination engine
  - Constants: `PAGE_HEIGHT = 900px`, `PAGE_WIDTH = 780px`
  - Measures content with ResizeObserver + requestAnimationFrame
  - Calculates page breaks automatically (critical for print/PDF export)
  - Returns `pageOffsets` array tracking where content breaks across pages
  - Re-measures on resize and setTimeout delays (80ms, 300ms for font/image loading)
- [src/template/basic/index.tsx](src/template/basic/index.tsx) - Template layout wrapper

**Pattern**: Wrap editor content in `ResumeTemplate` to enable pagination.

---

## Key Developer Workflows

### Running the Application
```bash
npm install                # Install dependencies (Create React App)
npm start                  # Start dev server (http://localhost:3000)
npm test                   # Run tests in watch mode
npm run build              # Production build (creates /build folder)
```

### Development Tips
- **Hot Reload**: Changes auto-refresh in browser when files saved
- **Redux DevTools**: Install Chrome extension to debug state changes
- **TypeScript Compilation**: Errors surface in terminal and editor
- **CSS Modules**: Each component usually has a `.css` file in same directory (e.g., `achievements.css` next to `achievements/index.tsx`)

### Testing Notes
- Test files: `**/*.test.tsx` (e.g., [src/App.test.tsx](src/App.test.tsx))
- Testing library configured in [src/setupTests.ts](src/setupTests.ts)
- ESLint extends `react-app` + `react-app/jest` configs

---

## Component Development Patterns

### Form Components (Editable Sections)
**Pattern Used** in achievements, education, workExperience, etc.:

```tsx
type Props = { editable?: boolean };
const Component: React.FC<Props> = ({ editable = false }) => {
  const [data, setData] = useState<DataType[]>([{ /* default fields */ }]);
  
  const handleAdd = () => setData([...data, newItem]);
  const handleChange = (index, key, value) => {
    const updated = [...data];
    updated[index][key] = value;
    setData(updated);
  };
  const handleDelete = (index) => {
    if (data.length > 1) setData(data.filter((_, i) => i !== index));
  };
  
  return (
    <div>
      {!editable && <Title />}
      {data.map((item, i) => (
        <div key={i}>
          <DivInput onChange={...} value={...} />
          {editable && <AddDeleteButton onAdd={...} onDelete={...} />}
        </div>
      ))}
    </div>
  );
};
```

**Key conventions**:
- Maintain at least one empty item in arrays (delete prevented if `length === 1`)
- Use `DivInput` (contentEditable) for editor mode, plain text for display mode
- Controlled components with explicit onChange handlers

### Input Components
- [src/common/inputField/index.tsx](src/common/inputField/index.tsx) - Standard `<input>` with focus styling
- [src/common/inputField/divInput.tsx](src/common/inputField/divInput.tsx) - ContentEditable `<div>` for inline editing
- Both support `onChange`, `value`, `placeholder`, and optional width

---

## File Organization Rules

**Structure Conventions**:
- Each component lives in a folder named after itself (e.g., `achievements/` folder)
- Index files export the main component: `export default Component` or `export type SomeType`
- Styles co-located: `componentName.css` in same folder
- Shared types exported from component index (e.g., `AchievementsDataType` from `achievements/index.tsx`)

**Naming**:
- Component files: PascalCase folder + `index.tsx` (e.g., `achievements/index.tsx` exports `Achievement`)
- CSS files: kebab-case matching component (e.g., `achievements.css`)
- Data type interfaces: `{ComponentName}Type` suffix (e.g., `AchievementsDataType`, `HeaderType`)
- Redux slices: `{sectionName}Slice.ts` in `store/{section}/` folder

---

## Redux State Integration (Current & Future)

**Current State**:
- Redux store wired but many components still use local `useState`
- Example: `headerSlice` exists but `HeaderDetails` component may manage state independently
- **Action Items**: Gradually migrate local state → Redux selectors/actions

**When Adding a New Feature**:
1. Define data type interface in the component
2. Create Redux slice in `store/{section}/{sectionName}Slice.ts` with:
   - `createSlice` with name, initialState, reducers
   - Export actions and reducer as default
3. Add reducer to store config in [src/store/index.ts](src/store/index.ts)
4. Use `useAppDispatch()` and `useAppSelector()` hooks in components

**Example Flow**:
```tsx
// In component
const dispatch = useAppDispatch();
const headerData = useAppSelector(state => state.header);

const handleChange = (field, value) => {
  dispatch(setHeaderField({ field, value }));
};
```

---

## Common Gotchas & Tips

1. **Component Naming**: Check if component name matches folder/export (e.g., `achievements/index.tsx` exports `Achievement`, not `Achievements`)

2. **Page Breaks**: Resume template recalculates on:
   - Content changes (useLayoutEffect + memo)
   - Window resize (ResizeObserver)
   - Font/image load delays (setTimeout 80ms, 300ms)
   - Always verify print preview after layout-affecting changes

3. **CSS Scope**: No CSS modules yet; use class names carefully to avoid global conflicts
   - Prefix classes: `achievements-item`, `achievement-details`, etc.

4. **Icon Usage**: FontAwesome v6 with tree-shaking support
   - Import from `@fortawesome/free-solid-svg-icons` or `-brands-svg-icons`
   - Use `<FontAwesomeIcon icon={iconName} />`

5. **TypeScript Strict Mode**: 
   - All components should have `React.FC<Props>` type annotation
   - Avoid `any` types; define interfaces for all props and state

---

## When You See...

- **"Cannot find module or its corresponding type declarations"**: Check import paths and ensure types are exported from component index files
- **Page breaks wrong**: Debug with React DevTools; check if template received latest content; verify setTimeout delays in ResumeTemplate
- **State not updating**: Check if Redux action was dispatched vs. local state mutated directly
- **Input not rendering**: Ensure `DivInput` or `InputField` receives both `value` AND `onChange` props

---

## Quick Reference Commands

```bash
npm start          # Dev server
npm test           # Test watch mode
npm run build      # Prod build
npm run eject      # ⚠️ One-way: exposes webpack config
```

**Install dependencies** (if new packages added):
```bash
npm install
```

---

## References

- React 18 Docs: https://react.dev
- Redux Toolkit Docs: https://redux-toolkit.js.org
- TypeScript: https://www.typescriptlang.org/docs
- FontAwesome React: https://fontawesome.com/docs/web/use-with/react
