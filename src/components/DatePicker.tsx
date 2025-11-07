'use client';

import { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

interface DatePickerProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
}

export default function DatePicker({ selectedDate, onDateChange }: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handlePreviousDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() - 1);
    // Don't allow going more than 7 days back
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    if (newDate >= sevenDaysAgo) {
      onDateChange(newDate);
    }
  };

  const handleNextDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + 1);
    // Don't allow selecting future dates
    if (newDate <= new Date()) {
      onDateChange(newDate);
    }
  };

  const handleToday = () => {
    onDateChange(new Date());
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSevenDaysAgo = (date: Date) => {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    return date.toDateString() === sevenDaysAgo.toDateString();
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={handlePreviousDay}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Previous day"
            disabled={isSevenDaysAgo(selectedDate)}
          >
            <ChevronLeft className={`h-5 w-5 ${isSevenDaysAgo(selectedDate) ? 'text-gray-300' : 'text-gray-600'}`} />
          </button>
          
          <div className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-gray-500" />
            <h2 className="text-lg font-semibold text-gray-800">
              {formatDate(selectedDate)}
              {isToday(selectedDate) && (
                <span className="ml-2 text-sm font-normal text-blue-600">(Today)</span>
              )}
            </h2>
          </div>
          
          <button
            onClick={handleNextDay}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Next day"
            disabled={isToday(selectedDate)}
          >
            <ChevronRight className={`h-5 w-5 ${isToday(selectedDate) ? 'text-gray-300' : 'text-gray-600'}`} />
          </button>
        </div>
        
        <div className="flex items-center space-x-2">
          {!isToday(selectedDate) && (
            <button
              onClick={handleToday}
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors text-sm font-medium"
            >
              Today
            </button>
          )}
          <span className="text-xs text-gray-500">
            {isSevenDaysAgo(selectedDate) && "(7 days ago limit)"}
          </span>
        </div>
      </div>
    </div>
  );
}