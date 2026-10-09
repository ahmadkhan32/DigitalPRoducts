'use strict';

/**
 * mongoose-schema.js — MongoDB schema (reference implementation)
 *
 * Provided for academic reference alongside the Supabase primary schema.
 * This matches the canonical record schema exactly.
 */

const mongoose = require('mongoose');

const RecordSchema = new mongoose.Schema(
  {
    // ── Identity ─────────────────────────────────────────────────────────────
    recordId   : { type: String, unique: true, index: true, required: true },
    recordType : {
      type  : String,
      enum  : ['tool', 'game', 'product', 'service', 'guide', 'page'],
      required: true,
    },

    // ── Content ───────────────────────────────────────────────────────────────
    name             : String,
    title            : String,
    category         : String,
    subcategory      : String,
    description      : String,
    shortDescription : String,
    tags             : [String],
    features         : [String],
    useCases         : [String],

    // ── Pricing ───────────────────────────────────────────────────────────────
    pricing  : String,            // 'free' | 'freemium' | 'paid' | null
    price    : Number,
    currency : String,

    // ── URLs ──────────────────────────────────────────────────────────────────
    officialUrl  : String,
    listingUrl   : String,
    imageUrl     : String,
    logoUrl      : String,

    // ── Social proof ──────────────────────────────────────────────────────────
    rating      : Number,
    reviewCount : Number,

    // ── Flags ─────────────────────────────────────────────────────────────────
    featured  : { type: Boolean, default: false },
    affiliate : { type: Boolean, default: false },

    // ── Dates ─────────────────────────────────────────────────────────────────
    publishedDate : Date,
    updatedDate   : Date,
    scrapedAt     : { type: Date, default: Date.now },

    // ── Crawler metadata ──────────────────────────────────────────────────────
    httpStatus : Number,
    pageType   : String,
    headings   : [String],
    h1         : String,
    linkCount  : Number,
    imageCount : Number,
  },
  {
    timestamps  : true,       // adds createdAt / updatedAt automatically
    versionKey  : false,
    collection  : 'records',
  }
);

// ── Indexes ────────────────────────────────────────────────────────────────────
RecordSchema.index({ recordType: 1 });
RecordSchema.index({ category  : 1 });
RecordSchema.index({ featured  : 1 });
RecordSchema.index({ scrapedAt : -1 });
RecordSchema.index({ tags      : 1 });

const SitemapSchema = new mongoose.Schema(
  {
    url         : { type: String, unique: true, required: true },
    pageType    : String,
    status      : Number,
    depth       : Number,
    isPublic    : { type: Boolean, default: true },
    isDuplicate : { type: Boolean, default: false },
    error       : String,
    crawledAt   : { type: Date, default: Date.now },
  },
  { versionKey: false, collection: 'sitemap' }
);

module.exports = {
  Record  : mongoose.model('Record',  RecordSchema),
  Sitemap : mongoose.model('Sitemap', SitemapSchema),
};
