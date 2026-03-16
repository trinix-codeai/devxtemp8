import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { CreditCard, Lock } from 'lucide-react';
import Input from '../common/Input';
import Button from '../common/Button';

const paymentSchema = z.object({
    cardName: z.string().min(2, 'Name on card is required'),
    cardNumber: z.string().regex(/^\d{16}$/, 'Must be a 16-digit card number'),
    expiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Must be MM/YY format'),
    cvc: z.string().regex(/^\d{3,4}$/, 'Must be 3 or 4 digits'),
});

type PaymentFormValues = z.infer<typeof paymentSchema>;

interface PaymentFormProps {
    onSubmit: (data: PaymentFormValues) => void;
    onBack: () => void;
    amount: number;
}

const PaymentForm = ({ onSubmit, onBack, amount }: PaymentFormProps) => {
    const [isProcessing, setIsProcessing] = useState(false);
    const { register, handleSubmit, formState: { errors } } = useForm<PaymentFormValues>({
        resolver: zodResolver(paymentSchema),
    });

    const handlePayment = async (data: PaymentFormValues) => {
        setIsProcessing(true);
        // Simulate payment processing delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsProcessing(false);
        onSubmit(data);
    };

    return (
        <form onSubmit={handleSubmit(handlePayment)} className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-6 flex items-start">
                <Lock className="w-5 h-5 text-teal mt-0.5 mr-3 flex-shrink-0" />
                <div>
                    <h4 className="text-sm font-bold text-navy mb-1">Secure Payment</h4>
                    <p className="text-xs text-gray-500">Your payment information is encrypted and secure. We do not store your full card details.</p>
                </div>
            </div>

            <div className="space-y-4">
                <Input
                    label="Name on Card"
                    placeholder="John Doe"
                    {...register('cardName')}
                    error={errors.cardName?.message}
                />

                <div className="relative">
                    <Input
                        label="Card Number"
                        placeholder="0000 0000 0000 0000"
                        maxLength={16}
                        {...register('cardNumber')}
                        error={errors.cardNumber?.message}
                    />
                    <div className="absolute top-[34px] right-3 flex space-x-1">
                        <CreditCard className="w-5 h-5 text-gray-400" />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <Input
                        label="Expiry Date"
                        placeholder="MM/YY"
                        maxLength={5}
                        {...register('expiry')}
                        error={errors.expiry?.message}
                    />
                    <Input
                        label="CVC"
                        placeholder="123"
                        maxLength={4}
                        type="password"
                        {...register('cvc')}
                        error={errors.cvc?.message}
                    />
                </div>
            </div>

            <div className="flex justify-between pt-6 border-t border-gray-100">
                <Button
                    type="button"
                    variant="ghost"
                    onClick={onBack}
                    disabled={isProcessing}
                >
                    Back
                </Button>
                <Button
                    type="submit"
                    disabled={isProcessing}
                    isLoading={isProcessing}
                    className="min-w-[200px]"
                >
                    {isProcessing ? 'Processing...' : `Pay $${amount.toFixed(2)}`}
                </Button>
            </div>
        </form>
    );
};

export default PaymentForm;
