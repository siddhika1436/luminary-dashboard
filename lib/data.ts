import { createServerClient } from "./supabase";
import type { Course } from "@/types";

export async function getCourses(): Promise<Course[]> {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from("courses")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Error fetching courses:", error);
    throw new Error("Failed to fetch courses");
  }

  return data ?? [];
}

export async function getCourseById(id: string): Promise<Course | null> {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from("courses")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching course:", error);
    return null;
  }

  return data;
}
