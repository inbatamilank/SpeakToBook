import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertHotelSchema, type InsertHotelBooking } from "@shared/schema";
import { useCreateHotelBooking } from "@/hooks/use-hotel";
import { CustomField } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { Hotel, Loader2 } from "lucide-react";

export default function HotelForm() {
  const mutation = useCreateHotelBooking();
  const { register, handleSubmit, formState: { errors }, reset } = useForm<InsertHotelBooking>({
    resolver: zodResolver(insertHotelSchema),
  });

  const onSubmit = (data: InsertHotelBooking) => {
    mutation.mutate(data, {
      onSuccess: () => reset()
    });
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <div className="inline-flex items-center justify-center p-3 bg-violet-50 text-violet-600 rounded-xl mb-4">
          <Hotel className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold">Hotel Room Reservation</h1>
        <p className="text-muted-foreground mt-2">Reserve your luxury stay across the globe.</p>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CustomField id="guestName" label="Primary Guest Name" register={register} error={errors.guestName} className="col-span-1 md:col-span-2" />
          <CustomField id="phone" label="Phone" register={register} error={errors.phone} />
          <CustomField id="email" label="Email Address" type="email" register={register} error={errors.email} />
          
          <div className="col-span-1 md:col-span-2 border-t border-border/50 my-2 pt-6">
            <h3 className="text-lg font-semibold mb-4">Reservation Details</h3>
          </div>

          <CustomField id="checkinDate" label="Check-in Date" type="date" register={register} error={errors.checkinDate} />
          <CustomField id="checkoutDate" label="Check-out Date" type="date" register={register} error={errors.checkoutDate} />
          <CustomField id="numberOfGuests" label="Number of Guests" type="number" register={register} error={errors.numberOfGuests} placeholder="2" />
          <CustomField id="roomType" label="Room Type" register={register} error={errors.roomType} placeholder="Deluxe / Suite / Standard" />
          <CustomField id="bedPreference" label="Bed Preference" register={register} error={errors.bedPreference} placeholder="King / Twin / Double" />
          <CustomField id="paymentMethod" label="Payment Method" register={register} error={errors.paymentMethod} placeholder="Credit Card / Pay at Hotel" />
          
          <CustomField id="specialRequests" label="Special Requests" type="textarea" register={register} error={errors.specialRequests} className="col-span-1 md:col-span-2" placeholder="Late check-in, high floor, etc." />

          <div className="col-span-1 md:col-span-2 mt-4">
            <Button type="submit" size="lg" className="w-full text-base h-14 rounded-xl" disabled={mutation.isPending}>
              {mutation.isPending ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
              Reserve Room
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
