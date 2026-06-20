import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const create = mutation({
  args: { language: v.string() },
  handler: async (ctx, args) => {
    const ref = `PJ-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    const id = await ctx.db.insert("applications", {
      referenceNumber: ref,
      language: args.language,
      status: "draft",
    });
    return { id, referenceNumber: ref };
  },
});

export const update = mutation({
  args: {
    id: v.id("applications"),
    data: v.any(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, args.data);
  },
});

export const submitApplication = mutation({
  args: { id: v.id("applications") },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      status: "submitted",
      submittedAt: new Date().toISOString(),
    });
  },
});

export const get = query({
  args: { id: v.id("applications") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});
