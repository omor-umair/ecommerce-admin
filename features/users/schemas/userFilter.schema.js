import { z } from "zod";

export const userFilterSchema = z.object({
  search: z.string().max(100).default(""),
  filterBy: z.enum(["role", "status", "orders", "createdAt"]).default("role"),
  role: z.string().default("all"),
  status: z.string().default("all"),
  minOrders: z.string().default(""),
  maxOrders: z.string().default(""),
  fromDate: z.string().default(""),
  toDate: z.string().default(""),
  sortBy: z
    .enum(["default", "newest", "oldest", "name_asc", "orders_desc"])
    .default("default"),
});