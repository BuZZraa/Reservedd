import { z } from "zod";

export const createEventSchema = z
  .object({
    title: z
      .string({ message: "Title is required." })
      .trim()
      .min(1, "Title cannot be empty.")
      .max(100, "Title must be at most 100 characters."),

    description: z
      .string({ message: "Description is required." })
      .trim()
      .min(1, "Description cannot be empty."),

    price: z
      .number({ message: "Price must be a number." })
      .min(0, "Price cannot be negative."),

    location: z
      .string({ message: "Location must be text." })
      .nullable()
      .optional(),

    images: z
      .array(z.string({ message: "Each image must be a string." }), {
        message: "Images must be a list.",
      })
      .max(5, "You can upload at most 5 images.")
      .nullable()
      .optional(),

    max_participants: z
      .number({ message: "Max participants is required." })
      .min(1, "Max participants cannot be empty."),

    user_id: z.string({ message: "User ID is required." }),

    start_date: z.coerce.date({ message: "Start date must be a valid date." }),
    end_date: z.coerce.date({ message: "End date must be a valid date." }),
  })
  .strict()
  .refine((data) => data.start_date <= data.end_date, {
    message: "Start date cannot be after end date.",
    path: ["end_date"],
  });
