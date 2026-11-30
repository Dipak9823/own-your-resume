import { DateRangeValue } from "../../common/startEndDateField";

const fromDate = (value: string, end: boolean) => {
  if (!value) return { month: "", year: "" };
  const iso = /^(\d{4})-(\d{2})/.exec(value);
  if (iso) {
    const month = Number(iso[2]);
    return {
      month: new Intl.DateTimeFormat("en", { month: "short" }).format(
        new Date(2000, month - 1, 1),
      ),
      year: iso[1],
    };
  }
  if (/^\d{1,4}$/.test(value)) {
    return { month: end ? "Dec" : "Jan", year: value };
  }
  const monthYear = /^([a-z]{3})\s+(\d{1,4})$/i.exec(value.trim());
  if (monthYear) {
    return {
      month: monthYear[1][0].toUpperCase() + monthYear[1].slice(1).toLowerCase(),
      year: monthYear[2],
    };
  }
  if (/^[a-z]{1,30}$/i.test(value.trim())) {
    return { month: value.trim(), year: "" };
  }
  return { month: "", year: "" };
};

export function parseProjectDateRange(value: string): DateRangeValue {
  let startValue = "";
  let endValue = "";
  let present = false;
  if (value.startsWith("project-dates:")) {
    const [startDate = "", endDate = "", presentValue = ""] = value
      .slice("project-dates:".length)
      .split("|");
    startValue = startDate;
    endValue = endDate;
    present = presentValue === "present";
  } else {
    const parts = value.trim().split(/\s+-\s+/);
    [startValue = "", endValue = ""] = parts;
    present =
      endValue.toLowerCase() === "present" ||
      (parts.length === 1 && startValue.toLowerCase() === "present");
    if (present && parts.length === 1) startValue = "";
  }

  const start = fromDate(startValue, false);
  const end = present ? { month: "", year: "" } : fromDate(endValue, true);
  return {
    startMonth: start.month,
    startYear: start.year,
    endMonth: present ? "Present" : end.month,
    endYear: present ? "" : end.year,
  };
}

export function normalizeProjectDateRange(value: {
  startMonth?: string;
  startYear?: string;
  endMonth?: string;
  endYear?: string;
  startEndDate?: string;
}): DateRangeValue {
  if (value.startEndDate !== undefined) {
    return parseProjectDateRange(value.startEndDate);
  }
  return {
    startMonth: value.startMonth ?? "",
    startYear: value.startYear ?? "",
    endMonth: value.endMonth ?? "",
    endYear: value.endYear ?? "",
  };
}
