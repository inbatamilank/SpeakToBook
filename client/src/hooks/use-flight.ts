import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import type { InsertFlightBooking, FlightBooking } from "@shared/schema";
import { playSuccessVoice } from "@/lib/voice";
import { useToast } from "@/hooks/use-toast";

export function useFlightBookings() {
  return useQuery({
    queryKey: [api.flight.list.path],
    queryFn: async () => {
      const res = await fetch(api.flight.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch flight bookings");
      return api.flight.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateFlightBooking() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertFlightBooking) => {
      const res = await fetch(api.flight.create.path, {
        method: api.flight.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to book flight");
      }
      return api.flight.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.flight.list.path] });
      toast({
        title: "Success",
        description: "Flight ticket booked successfully.",
      });
      playSuccessVoice("Your flight ticket has been booked successfully.");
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

export function useDeleteFlightBooking() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(api.flight.delete.path.replace(":id", id), {
        method: api.flight.delete.method,
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to delete booking");
      }
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.flight.list.path] });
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
