import { authTables } from "@convex-dev/auth/server";
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

const schema = defineSchema({
  ...authTables,
  applications: defineTable({
    referenceNumber: v.string(),
    language: v.string(),
    status: v.string(), // draft, submitted, approved, rejected

    // Personal
    salutation: v.optional(v.string()),
    firstName: v.optional(v.string()),
    lastName: v.optional(v.string()),
    dateOfBirth: v.optional(v.string()),
    nationality: v.optional(v.string()),
    maritalStatus: v.optional(v.string()),
    children: v.optional(v.number()),
    email: v.optional(v.string()),
    phone: v.optional(v.string()),
    street: v.optional(v.string()),
    postalCode: v.optional(v.string()),
    city: v.optional(v.string()),

    // Employment
    employmentStatus: v.optional(v.string()),
    occupation: v.optional(v.string()),
    employer: v.optional(v.string()),
    grossIncome: v.optional(v.number()),
    netIncome: v.optional(v.number()),
    employedSince: v.optional(v.string()),

    // Current pension
    hasStatutory: v.optional(v.boolean()),
    statutoryAmount: v.optional(v.number()),
    hasCompanyPension: v.optional(v.boolean()),
    companyContribution: v.optional(v.number()),
    hasRiester: v.optional(v.boolean()),
    hasRuerup: v.optional(v.boolean()),
    hasPrivate: v.optional(v.boolean()),
    otherSavings: v.optional(v.number()),
    monthlyBudget: v.optional(v.number()),

    // Goals
    retirementAge: v.optional(v.number()),
    targetPension: v.optional(v.number()),
    riskTolerance: v.optional(v.string()),
    esgPreference: v.optional(v.boolean()),
    priority: v.optional(v.string()),

    // Selected product
    selectedProduct: v.optional(v.string()),
    contributionAmount: v.optional(v.number()),
    paymentFrequency: v.optional(v.string()),

    // Payment
    accountHolder: v.optional(v.string()),
    iban: v.optional(v.string()),
    bic: v.optional(v.string()),
    sepaAuthorized: v.optional(v.boolean()),

    // Contract
    termsAccepted: v.optional(v.boolean()),
    withdrawalAcknowledged: v.optional(v.boolean()),
    signature: v.optional(v.string()),
    submittedAt: v.optional(v.string()),
  }).index("by_reference", ["referenceNumber"]),
});

export default schema;
