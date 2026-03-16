import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Input from '../common/Input';
import Button from '../common/Button';

const guestSchema = z.object({
    firstName: z.string().min(2, 'First name is required'),
    lastName: z.string().min(2, 'Last name is required'),
    email: z.string().email('Invalid email address'),
    phone: z.string().min(10, 'Valid phone number is required'),
    specialRequests: z.string().optional(),
});

type GuestFormValues = z.infer<typeof guestSchema>;

interface GuestDetailsFormProps {
    onSubmit: (data: GuestFormValues) => void;
    onBack: () => void;
}

const GuestDetailsForm = ({ onSubmit, onBack }: GuestDetailsFormProps) => {
    const { register, handleSubmit, formState: { errors } } = useForm<GuestFormValues>({
        resolver: zodResolver(guestSchema),
    });

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                    label="First Name"
                    placeholder="John"
                    {...register('firstName')}
                    error={errors.firstName?.message}
                />
                <Input
                    label="Last Name"
                    placeholder="Doe"
                    {...register('lastName')}
                    error={errors.lastName?.message}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                    label="Email Address"
                    type="email"
                    placeholder="john.doe@example.com"
                    {...register('email')}
                    error={errors.email?.message}
                />
                <Input
                    label="Phone Number"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    {...register('phone')}
                    error={errors.phone?.message}
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Special Requests (Optional)
                </label>
                <textarea
                    {...register('specialRequests')}
                    rows={4}
                    className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal sm:text-sm"
                    placeholder="Let the property know if you have any special requests..."
                />
            </div>

            <div className="flex justify-between pt-6 border-t border-gray-100">
                <Button
                    type="button"
                    variant="ghost"
                    onClick={onBack}
                >
                    Modify Selection
                </Button>
                <Button type="submit">
                    Continue to Payment
                </Button>
            </div>
        </form>
    );
};

export default GuestDetailsForm;
