import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import type { InsertHotelBooking, HotelBooking } from "@shared/schema";
import { playSuccessVoice } from "@/lib/voice";
import { useToast } from "@/hooks/use-toast";

export function useHotelBookings() {
  return useQuery({
    queryKey: [api.hotel.list.path],
    queryFn: async () => {
      const res = await fetch(api.hotel.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch hotel bookings");
      return api.hotel.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateHotelBooking() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertHotelBooking) => {
      const res = await fetch(api.hotel.create.path, {
        method: api.hotel.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to book hotel");
      }
      return api.hotel.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.hotel.list.path] });
      toast({
        title: "Success",
        description: "Hotel room reservation confirmed.",
      });
      playSuccessVoice("Your hotel room reservation is confirmed.");
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  });
}

export function useDeleteHotelBooking() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(api.hotel.delete.path.replace(":id", id), {
        method: api.hotel.delete.method,
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to delete booking");
      }
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.hotel.list.path] });
      toast({
        title: "Success",
        description: "Booking deleted successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  });
}
