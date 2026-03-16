import { format, differenceInDays, addDays, isBefore, startOfDay } from 'date-fns';

export const formatDate = (date: Date | string, formatStr: string = 'MMM dd, yyyy') => {
    if (!date) return '';
    return format(new Date(date), formatStr);
};

export const calculateNights = (startDate: Date, endDate: Date): number => {
    return Math.max(0, differenceInDays(startOfDay(endDate), startOfDay(startDate)));
};

export const getNextDay = (date: Date): Date => {
    return addDays(date, 1);
};

export const isDateBeforeToday = (date: Date): boolean => {
    return isBefore(startOfDay(date), startOfDay(new Date()));
};
