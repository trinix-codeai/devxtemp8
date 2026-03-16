export interface PriceBreakdown {
    baseTotal: number;
    taxes: number;
    fees: number;
    discount: number;
    grandTotal: number;
}

export const calculatePrice = (
    basePricePerNight: number,
    nights: number,
    rooms: number = 1,
    discountPercentage: number = 0
): PriceBreakdown => {
    const baseTotal = basePricePerNight * nights * rooms;
    const discountAmount = baseTotal * (discountPercentage / 100);
    const subTotal = baseTotal - discountAmount;

    // Example tax rate 10% and fixed service fee
    const taxes = subTotal * 0.10;
    const fees = 25 * rooms;

    const grandTotal = subTotal + taxes + fees;

    return {
        baseTotal,
        taxes,
        fees,
        discount: discountAmount,
        grandTotal
    };
};

export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
};
