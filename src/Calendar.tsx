import React, { useState, useEffect } from "react";
import { eachDayOfInterval, isSaturday, isSunday, isLeapYear } from "date-fns";

const Calendar: React.FC = () => {
  const [filteredDays, setFilteredDays] = useState<Date[]>([]);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    // Generate calendar for the current year
    const startOfYear = new Date(currentYear, 0, 1);
    const endOfYear = new Date(currentYear, 11, 31);

    // Generate all days in the year and filter weekends
    const daysInYear = eachDayOfInterval({ start: startOfYear, end: endOfYear });
    const filteredDays = daysInYear.filter(day => !isSaturday(day) && !isSunday(day));
    setFilteredDays(filteredDays);
  }, [currentYear]);

  return (
    <div className="mt-4">
      <h2 className="text-xl font-medium">Calendar for {currentYear}</h2>
      <p>{isLeapYear(new Date()) ? "This is a leap year!" : "This is not a leap year."}</p>

      <div className="grid grid-cols-7 gap-2 mt-4">
        {filteredDays.map((day, index) => (
          <div key={index} className="p-2 bg-gray-200 text-center rounded-md">
            {day.getDate()}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;
