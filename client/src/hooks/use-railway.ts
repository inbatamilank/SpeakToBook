import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import type { InsertRailwayTicket, RailwayTicket } from "@shared/schema";
import { playSuccessVoice } from "@/lib/voice";
import { useToast } from "@/hooks/use-toast";

export function useRailwayTickets() {
  return useQuery({
    queryKey: [api.railway.list.path],
    queryFn: async () => {
      const res = await fetch(api.railway.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch railway tickets");
      return api.railway.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateRailwayTicket() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertRailwayTicket) => {
      const res = await fetch(api.railway.create.path, {
        method: api.railway.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to book ticket");
      }
      return api.railway.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.railway.list.path] });
      toast({
        title: "Success",
        description: "Railway ticket booked successfully.",
      });
      playSuccessVoice("Your railway ticket booking has been completed.");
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

export function useDeleteRailwayTicket() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(api.railway.delete.path.replace(":id", id), {
        method: api.railway.delete.method,
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to delete ticket");
      }
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.railway.list.path] });
      toast({
        title: "Success",
        description: "Ticket deleted successfully.",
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
