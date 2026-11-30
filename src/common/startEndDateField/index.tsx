import React, { useId, useMemo, useState } from "react";
import { validateResumeDateRange } from "../../validation/resume";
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
  groupLabel?: string;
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
  groupLabel = "Date range",
}) => {
  const currentValue = useMemo(() => ({ ...defaultValue, ...value }), [value]);
  const [dateError, setDateError] = useState(() =>
    validateResumeDateRange(currentValue),
  );
  const errorId = `${useId()}-date-error`;
  const isPresent =
    currentValue.endMonth.trim().toLowerCase() === "present" ||
    currentValue.endYear.trim().toLowerCase() === "present";

  const updateField = (field: keyof DateRangeValue, nextValue: string) => {
    const next = {
      ...currentValue,
      [field]: nextValue,
    };
    onChange(next);
    setDateError(validateResumeDateRange(next));
  };

  const updatePresent = (checked: boolean) => {
    const next = {
      ...currentValue,
      endMonth: checked
        ? "Present"
        : currentValue.endMonth.toLowerCase() === "present"
          ? ""
          : currentValue.endMonth,
      endYear: checked
        ? ""
        : currentValue.endYear.toLowerCase() === "present"
          ? ""
          : currentValue.endYear,
    };
    onChange(next);
    setDateError(validateResumeDateRange(next));
  };

  if (!editable) {
    const start = [currentValue.startMonth, currentValue.startYear]
      .filter(Boolean)
      .join(" ");
    const end = isPresent
      ? "Present"
      : [currentValue.endMonth, currentValue.endYear]
          .filter(Boolean)
          .join(" ");

    return (
      <div className="date-range-display">
        {start || ""}
        {start && end ? " - " : ""}
        {end}
      </div>
    );
  }

  return (
    <div
      className="date-range-field"
      role="group"
      aria-label={groupLabel}
      aria-describedby={dateError ? errorId : undefined}
    >
      <div className="date-range-block">
        <span className="date-range-label">From</span>
        <div className="date-range-inputs">
          <input
            type="text"
            value={currentValue.startMonth}
            onChange={(event) => updateField("startMonth", event.target.value)}
            onBlur={() => setDateError(validateResumeDateRange(currentValue))}
            placeholder="Month"
            aria-label={`${groupLabel} start month`}
            aria-invalid={Boolean(dateError)}
            aria-describedby={dateError ? errorId : undefined}
            maxLength={30}
          />
          <span className="date-range-separator" aria-hidden="true">/</span>
          <input
            type="text"
            value={currentValue.startYear}
            onChange={(event) => updateField("startYear", event.target.value)}
            onBlur={() => setDateError(validateResumeDateRange(currentValue))}
            placeholder="Year"
            inputMode="numeric"
            aria-label={`${groupLabel} start year`}
            aria-invalid={Boolean(dateError)}
            aria-describedby={dateError ? errorId : undefined}
            maxLength={4}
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
                onChange={(event) => updatePresent(event.target.checked)}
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
              onChange={(event) => updateField("endMonth", event.target.value)}
              onBlur={() => setDateError(validateResumeDateRange(currentValue))}
              placeholder="Month"
              aria-label={`${groupLabel} end month`}
              aria-invalid={Boolean(dateError)}
              aria-describedby={dateError ? errorId : undefined}
              maxLength={30}
            />
            <span className="date-range-separator" aria-hidden="true">/</span>
            <input
              type="text"
              value={currentValue.endYear}
              onChange={(event) => updateField("endYear", event.target.value)}
              onBlur={() => setDateError(validateResumeDateRange(currentValue))}
              placeholder="Year"
              inputMode="numeric"
              aria-label={`${groupLabel} end year`}
              aria-invalid={Boolean(dateError)}
              aria-describedby={dateError ? errorId : undefined}
              maxLength={4}
            />
          </div>
        )}
      </div>
      {dateError && (
        <p className="date-range-error" id={errorId} role="alert">
          {dateError}
        </p>
      )}
    </div>
  );
};

export default StartEndDateField;
