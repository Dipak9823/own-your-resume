import React, { useMemo } from "react";
import "./startEndDateField.css";

export type DateRangeValue = {
  startMonth: string;
  startYear: string;
  endMonth: string;
  endYear: string;
};

type StartEndDateFieldProps = {
  value?: Partial<DateRangeValue>;
  onChange: (value: DateRangeValue) => void;
  editable?: boolean;
  allowPresent?: boolean;
};

const defaultValue: DateRangeValue = {
  startMonth: "",
  startYear: "",
  endMonth: "",
  endYear: "",
};

const StartEndDateField: React.FC<StartEndDateFieldProps> = ({
  value,
  onChange,
  editable = true,
  allowPresent = false,
}) => {
  const currentValue = useMemo(() => ({ ...defaultValue, ...value }), [value]);
  const isPresent =
    currentValue.endMonth.trim().toLowerCase() === "present" ||
    currentValue.endYear.trim().toLowerCase() === "present";

  const updateField = (field: keyof DateRangeValue, nextValue: string) => {
    onChange({
      ...currentValue,
      [field]: nextValue,
    });
  };

  if (!editable) {
    const start = [currentValue.startMonth, currentValue.startYear]
      .filter(Boolean)
      .join(" / ");
    const end = [currentValue.endMonth, currentValue.endYear]
      .filter(Boolean)
      .join(" / ");

    return (
      <div className="date-range-display">
        {start || ""}
        {start && end ? " - " : ""}
        {end}
      </div>
    );
  }

  return (
    <div className="date-range-field">
      <div className="date-range-block">
        <span className="date-range-label">From</span>
        <div className="date-range-inputs">
          <input
            type="text"
            value={currentValue.startMonth}
            onChange={(e) => updateField("startMonth", e.target.value)}
            placeholder="Month"
          />
          <span className="date-range-separator" aria-hidden="true">
            /
          </span>
          <input
            type="text"
            value={currentValue.startYear}
            onChange={(e) => updateField("startYear", e.target.value)}
            placeholder="Year"
          />
        </div>
      </div>

      <div className="date-range-block">
        <div className="date-range-heading">
          <span className="date-range-label">To</span>
          {allowPresent && (
            <label className="date-range-present">
              <input
                type="checkbox"
                checked={isPresent}
                onChange={(event) =>
                  onChange({
                    ...currentValue,
                    endMonth: event.target.checked
                      ? "Present"
                      : currentValue.endMonth.toLowerCase() === "present"
                        ? ""
                        : currentValue.endMonth,
                    endYear: event.target.checked
                      ? ""
                      : currentValue.endYear.toLowerCase() === "present"
                        ? ""
                        : currentValue.endYear,
                  })
                }
              />
              Present
            </label>
          )}
        </div>
        {!isPresent && (
          <div className="date-range-inputs">
            <input
              type="text"
              value={currentValue.endMonth}
              onChange={(e) => updateField("endMonth", e.target.value)}
              placeholder="Month"
            />
            <span className="date-range-separator" aria-hidden="true">
              /
            </span>
            <input
              type="text"
              value={currentValue.endYear}
              onChange={(e) => updateField("endYear", e.target.value)}
              placeholder="Year"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default StartEndDateField;
