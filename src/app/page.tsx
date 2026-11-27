"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

/* =====================================
   TYPES
===================================== */

type Lang = "en" | "ur";

type FeatureText = {
  title: string;
  short: string;
  overview: string;
  steps: string[];
  benefits: string[];
  cta: string;
};

type Unit = "marla" | "kanal" | "sqft" | "acre";

/* =====================================
   LANGUAGES
===================================== */

const LANGS: { code: Lang; name: string; sub: string }[] = [
  { code: "en", name: "English", sub: "EN" },
  { code: "ur", name: "اردو", sub: "UR" },
];

const UNITS: Record<Lang, Record<Unit, string>> = {
  en: { marla: "Marla", kanal: "Kanal", sqft: "sq ft", acre: "Acre" },
  ur: { marla: "مرلہ", kanal: "کنال", sqft: "مربع فٹ", acre: "ایکڑ" },
};

/* =====================================
   SHARED (language independent) DATA
===================================== */

const FEATURE_META = [
  { id: "smart-search", icon: "✧", href: "/#search" },
  { id: "price-check", icon: "₨", href: "/services" },
  { id: "location-score", icon: "◎", href: "/services" },
  { id: "area-comparison", icon: "⇄", href: "/services" },
  { id: "price-prediction", icon: "↗", href: "/services" },
  { id: "investment-analysis", icon: "▦", href: "/services" },
  { id: "chat-assistant", icon: "✉", href: "/services" },
  { id: "future-development", icon: "◈", href: "/services" },
];

const LOCATION_META = [
  { q: "Karachi" },
  { q: "Lahore" },
  { q: "Islamabad" },
  { q: "Rawalpindi" },
  { q: "Faisalabad" },
  { q: "Peshawar" },
];

const PRICE_VALUES = [
  "5000000",
  "10000000",
  "20000000",
  "30000000",
  "50000000",
  "100000000",
];

const SUGGESTION_HREFS = [
  "/properties?q=5+marla+house+in+Lahore",
  "/properties?q=apartment+in+Karachi+under+2+crore",
  "/properties?q=plot+in+Islamabad",
  "/properties?q=shop+for+rent+in+Faisalabad",
];

type TypeOption = { q: string; en: string; ur: string };
type SizeOption = { n: string; unit: Unit };

const CATEGORY_META: {
  id: string;
  icon: string;
  href: string;
  base: string;
  types: TypeOption[];
  sizes: SizeOption[];
}[] = [
  {
    id: "homes",
    icon: "⌂",
    href: "/properties?type=house",
    base: "type=house",
    types: [
      { q: "type=house", en: "House", ur: "گھر" },
      { q: "type=apartment", en: "Apartment", ur: "اپارٹمنٹ" },
      {
        q: "type=apartment&subtype=penthouse",
        en: "Penthouse",
        ur: "پینٹ ہاؤس",
      },
      {
        q: "type=house&subtype=upper-portion",
        en: "Upper Portion",
        ur: "اپر پورشن",
      },
      {
        q: "type=house&subtype=lower-portion",
        en: "Lower Portion",
        ur: "لوئر پورشن",
      },
      { q: "type=house&subtype=farmhouse", en: "Farmhouse", ur: "فارم ہاؤس" },
      { q: "type=house&subtype=room", en: "Room", ur: "کمرہ" },
    ],
    sizes: [
      { n: "3", unit: "marla" },
      { n: "5", unit: "marla" },
      { n: "7", unit: "marla" },
      { n: "10", unit: "marla" },
      { n: "1", unit: "kanal" },
      { n: "2", unit: "kanal" },
      { n: "4", unit: "kanal" },
    ],
  },
  {
    id: "plots",
    icon: "▢",
    href: "/properties?type=plot",
    base: "type=plot",
    types: [
      {
        q: "type=plot&subtype=residential",
        en: "Residential Plot",
        ur: "رہائشی پلاٹ",
      },
      {
        q: "type=plot&subtype=commercial",
        en: "Commercial Plot",
        ur: "کمرشل پلاٹ",
      },
      {
        q: "type=plot&subtype=agricultural",
        en: "Agricultural Land",
        ur: "زرعی زمین",
      },
      {
        q: "type=plot&subtype=industrial",
        en: "Industrial Land",
        ur: "صنعتی زمین",
      },
      { q: "type=plot&subtype=file", en: "Plot File", ur: "پلاٹ فائل" },
      {
        q: "type=plot&subtype=farmhouse",
        en: "Farmhouse Land",
        ur: "فارم ہاؤس لینڈ",
      },
    ],
    sizes: [
      { n: "3", unit: "marla" },
      { n: "5", unit: "marla" },
      { n: "7", unit: "marla" },
      { n: "10", unit: "marla" },
      { n: "1", unit: "kanal" },
      { n: "2", unit: "kanal" },
      { n: "4", unit: "kanal" },
      { n: "8", unit: "kanal" },
    ],
  },
  {
    id: "commercial",
    icon: "▤",
    href: "/properties?type=commercial",
    base: "type=commercial",
    types: [
      { q: "type=commercial&subtype=shop", en: "Shop", ur: "دکان" },
      { q: "type=commercial&subtype=office", en: "Office", ur: "دفتر" },
      { q: "type=commercial&subtype=building", en: "Building", ur: "عمارت" },
      { q: "type=commercial&subtype=plaza", en: "Plaza", ur: "پلازہ" },
      { q: "type=commercial&subtype=warehouse", en: "Warehouse", ur: "گودام" },
      { q: "type=commercial&subtype=factory", en: "Factory", ur: "فیکٹری" },
      { q: "type=commercial&subtype=showroom", en: "Showroom", ur: "شوروم" },
    ],
    sizes: [
      { n: "4", unit: "marla" },
      { n: "8", unit: "marla" },
      { n: "1", unit: "kanal" },
      { n: "500", unit: "sqft" },
      { n: "1,000", unit: "sqft" },
      { n: "2,000", unit: "sqft" },
      { n: "5,000", unit: "sqft" },
    ],
  },
];

/* =====================================
   FEATURE TEXT (English + Urdu)
===================================== */

const FEATURE_TEXT: Record<Lang, FeatureText[]> = {
  en: [
    {
      title: "AI Smart Property Search",
      short: "Describe what you want in plain words and get matching listings.",
      overview:
        "Skip the endless filters. Type your requirement the way you would say it to an agent, and Aashiana understands the budget, location, size and property type behind it.",
      steps: [
        "Write your requirement, e.g. “4 bedroom house in DHA Lahore under 3 crore”.",
        "Our AI extracts city, area, budget, size and type from your sentence.",
        "You get ranked listings that match your intent, not just keywords.",
      ],
      benefits: [
        "Works with Marla, Kanal, Lac and Crore",
        "No need to fill multiple filters",
        "Refine results with a follow-up sentence",
      ],
      cta: "Try Smart Search",
    },
    {
      title: "AI Listing Price Check",
      short: "Find out if a listing is fairly priced, overpriced or a good deal.",
      overview:
        "Compare any listing against similar properties in the same area, so you know whether the asking price is realistic before you start negotiating.",
      steps: [
        "Select a listing or enter its details and asking price.",
        "The AI compares it with recent similar listings nearby.",
        "You receive a fair price range and a clear verdict.",
      ],
      benefits: [
        "Avoid overpaying",
        "Stronger position in negotiations",
        "Fair price range for every listing",
      ],
      cta: "Check a Price",
    },
    {
      title: "AI Location Score",
      short: "A single score that shows how good an area is to live in.",
      overview:
        "Every location gets a score based on the things that matter in daily life, so you can judge a neighbourhood quickly and fairly.",
      steps: [
        "Choose a city and area or pick a property.",
        "The AI evaluates access, amenities, safety and infrastructure.",
        "You see an overall score with a breakdown by category.",
      ],
      benefits: [
        "Schools, hospitals and markets nearby",
        "Road access and public transport",
        "Easy to compare against other areas",
      ],
      cta: "View Location Scores",
    },
    {
      title: "AI Area Comparison",
      short: "Compare two or more areas side by side before you decide.",
      overview:
        "Torn between two societies or cities? Put them next to each other and see prices, growth, rental yield and lifestyle in one view.",
      steps: [
        "Pick up to three areas you are considering.",
        "The AI gathers price trends, rent levels and amenities.",
        "A side-by-side summary highlights where each area wins.",
      ],
      benefits: [
        "Average price per Marla or square foot",
        "Rental yield and demand",
        "Plain-language recommendation",
      ],
      cta: "Compare Areas",
    },
    {
      title: "Property Price Prediction",
      short: "See where a property’s value is likely to go in the coming years.",
      overview:
        "Our model studies historical prices, demand and local trends to estimate how a property’s value may change, helping you buy or sell at the right time.",
      steps: [
        "Enter the property type, size and location.",
        "The model analyses past prices and market movement.",
        "You get an estimated value today and a projected range ahead.",
      ],
      benefits: [
        "Estimated current market value",
        "1, 3 and 5 year projections",
        "Confidence range, not a single guess",
      ],
      cta: "Predict a Price",
    },
    {
      title: "AI Investment Analysis",
      short: "Understand returns, risk and resale potential before investing.",
      overview:
        "Turn a property into clear numbers. The analysis estimates rental income, appreciation and risk so you can compare investments with confidence.",
      steps: [
        "Select a property or enter purchase price and expected rent.",
        "The AI calculates yield, growth potential and risk factors.",
        "You receive an investment summary with strengths and warnings.",
      ],
      benefits: [
        "Rental yield and payback period",
        "Appreciation outlook",
        "Risk flags in plain language",
      ],
      cta: "Analyse an Investment",
    },
    {
      title: "AI Real Estate Chat Assistant",
      short: "Ask any property question and get an instant, helpful answer.",
      overview:
        "A conversational assistant available any time of day. Ask about areas, prices, buying steps or documents and get clear answers without waiting.",
      steps: [
        "Open the chat and ask your question in English or Roman Urdu.",
        "The assistant uses Aashiana’s data to answer.",
        "Continue the conversation or jump straight to matching listings.",
      ],
      benefits: [
        "Available 24/7",
        "Guidance on buying, selling and renting",
        "Links directly to relevant properties",
      ],
      cta: "Start Chatting",
    },
    {
      title: "AI Future Development Predictor",
      short: "Spot areas that are about to grow before prices catch up.",
      overview:
        "New roads, housing schemes and commercial projects change an area’s value. The predictor looks at development signals to show where growth is likely next.",
      steps: [
        "Choose a city or a specific area.",
        "The AI reviews planned infrastructure and development activity.",
        "You see a growth outlook and the factors driving it.",
      ],
      benefits: [
        "Early view of emerging areas",
        "Infrastructure and project signals",
        "Helps time your purchase",
      ],
      cta: "Explore Growth Areas",
    },
  ],
  ur: [
    {
      title: "اے آئی اسمارٹ پراپرٹی سرچ",
      short: "سادہ الفاظ میں اپنی ضرورت بتائیں اور مطابقت رکھنے والی لسٹنگز پائیں۔",
      overview:
        "بے شمار فلٹرز کو چھوڑیں۔ اپنی ضرورت ایسے لکھیں جیسے ایجنٹ کو بتاتے ہیں، اور آشیانہ بجٹ، مقام، سائز اور پراپرٹی کی قسم سمجھ لیتا ہے۔",
      steps: [
        "اپنی ضرورت لکھیں، مثلاً “ڈی ایچ اے لاہور میں 3 کروڑ سے کم کا 4 بیڈروم گھر”۔",
        "ہمارا اے آئی آپ کے جملے سے شہر، علاقہ، بجٹ، سائز اور قسم نکالتا ہے۔",
        "آپ کو صرف الفاظ نہیں بلکہ آپ کے مقصد سے ملتی جلتی لسٹنگز ترتیب سے ملتی ہیں۔",
      ],
      benefits: [
        "مرلہ، کنال، لاکھ اور کروڑ کے ساتھ کام کرتا ہے",
        "کئی فلٹرز بھرنے کی ضرورت نہیں",
        "اگلے جملے سے نتائج کو مزید بہتر بنائیں",
      ],
      cta: "اسمارٹ سرچ آزمائیں",
    },
    {
      title: "اے آئی لسٹنگ پرائس چیک",
      short: "جانیں کہ لسٹنگ کی قیمت مناسب ہے، زیادہ ہے یا اچھا سودا۔",
      overview:
        "کسی بھی لسٹنگ کا اسی علاقے کی ملتی جلتی پراپرٹیز سے موازنہ کریں تاکہ بات چیت سے پہلے معلوم ہو کہ مانگی گئی قیمت حقیقت پسندانہ ہے یا نہیں۔",
      steps: [
        "کوئی لسٹنگ منتخب کریں یا اس کی تفصیلات اور مطلوبہ قیمت درج کریں۔",
        "اے آئی اسے قریبی حالیہ ملتی جلتی لسٹنگز سے ملاتا ہے۔",
        "آپ کو مناسب قیمت کی حد اور واضح رائے ملتی ہے۔",
      ],
      benefits: [
        "زیادہ قیمت دینے سے بچیں",
        "سودے بازی میں مضبوط پوزیشن",
        "ہر لسٹنگ کے لیے مناسب قیمت کی حد",
      ],
      cta: "قیمت چیک کریں",
    },
    {
      title: "اے آئی لوکیشن اسکور",
      short: "ایک اسکور جو بتاتا ہے کہ کوئی علاقہ رہائش کے لیے کتنا اچھا ہے۔",
      overview:
        "ہر مقام کو روزمرہ زندگی کی اہم چیزوں کی بنیاد پر اسکور دیا جاتا ہے تاکہ آپ کسی علاقے کو جلدی اور منصفانہ طور پر پرکھ سکیں۔",
      steps: [
        "شہر اور علاقہ منتخب کریں یا کوئی پراپرٹی چنیں۔",
        "اے آئی رسائی، سہولیات، حفاظت اور انفراسٹرکچر کا جائزہ لیتا ہے۔",
        "آپ کو مجموعی اسکور کے ساتھ ہر زمرے کی تفصیل نظر آتی ہے۔",
      ],
      benefits: [
        "قریب اسکول، ہسپتال اور بازار",
        "سڑکوں تک رسائی اور پبلک ٹرانسپورٹ",
        "دوسرے علاقوں سے موازنہ آسان",
      ],
      cta: "لوکیشن اسکور دیکھیں",
    },
    {
      title: "اے آئی ایریا کمپیریزن",
      short: "فیصلے سے پہلے دو یا زیادہ علاقوں کا آمنے سامنے موازنہ کریں۔",
      overview:
        "دو سوسائٹیوں یا شہروں میں الجھن ہے؟ انہیں ساتھ رکھیں اور قیمتیں، ترقی، کرایے کی آمدن اور طرزِ زندگی ایک ہی نظر میں دیکھیں۔",
      steps: [
        "زیادہ سے زیادہ تین علاقے منتخب کریں۔",
        "اے آئی قیمتوں کے رجحانات، کرایے اور سہولیات جمع کرتا ہے۔",
        "ایک موازنہ خلاصہ بتاتا ہے کہ ہر علاقہ کہاں بہتر ہے۔",
      ],
      benefits: [
        "فی مرلہ یا فی مربع فٹ اوسط قیمت",
        "کرایے کی آمدن اور مانگ",
        "سادہ زبان میں سفارش",
      ],
      cta: "علاقوں کا موازنہ کریں",
    },
    {
      title: "پراپرٹی پرائس پریڈکشن",
      short: "دیکھیں کہ آنے والے برسوں میں پراپرٹی کی قدر کہاں جا سکتی ہے۔",
      overview:
        "ہمارا ماڈل تاریخی قیمتوں، مانگ اور مقامی رجحانات کا مطالعہ کر کے اندازہ لگاتا ہے کہ پراپرٹی کی قدر کیسے بدل سکتی ہے، تاکہ آپ صحیح وقت پر خرید یا بیچ سکیں۔",
      steps: [
        "پراپرٹی کی قسم، سائز اور مقام درج کریں۔",
        "ماڈل ماضی کی قیمتوں اور مارکیٹ کی حرکت کا تجزیہ کرتا ہے۔",
        "آپ کو آج کی تخمینی قدر اور آئندہ کی متوقع حد ملتی ہے۔",
      ],
      benefits: [
        "موجودہ مارکیٹ ویلیو کا تخمینہ",
        "1، 3 اور 5 سال کے اندازے",
        "ایک اندازے کے بجائے اعتماد کی حد",
      ],
      cta: "قیمت کی پیش گوئی کریں",
    },
    {
      title: "اے آئی انویسٹمنٹ اینالیسس",
      short: "سرمایہ کاری سے پہلے منافع، خطرہ اور دوبارہ فروخت کی صلاحیت سمجھیں۔",
      overview:
        "پراپرٹی کو واضح اعداد میں بدلیں۔ تجزیہ کرائے کی آمدن، قدر میں اضافہ اور خطرے کا اندازہ لگاتا ہے تاکہ آپ اعتماد سے سرمایہ کاری کا موازنہ کر سکیں۔",
      steps: [
        "کوئی پراپرٹی منتخب کریں یا خریداری کی قیمت اور متوقع کرایہ درج کریں۔",
        "اے آئی منافع، ترقی کی صلاحیت اور خطرے کے عوامل کا حساب لگاتا ہے۔",
        "آپ کو خوبیوں اور انتباہات کے ساتھ سرمایہ کاری کا خلاصہ ملتا ہے۔",
      ],
      benefits: [
        "کرائے کا منافع اور رقم کی واپسی کی مدت",
        "قدر میں اضافے کا امکان",
        "سادہ زبان میں خطرے کی نشاندہی",
      ],
      cta: "سرمایہ کاری کا تجزیہ کریں",
    },
    {
      title: "اے آئی ریئل اسٹیٹ چیٹ اسسٹنٹ",
      short: "پراپرٹی سے متعلق کوئی بھی سوال پوچھیں اور فوری مددگار جواب پائیں۔",
      overview:
        "ایک گفتگو کرنے والا اسسٹنٹ جو دن کے کسی بھی وقت دستیاب ہے۔ علاقوں، قیمتوں، خریداری کے مراحل یا دستاویزات کے بارے میں پوچھیں اور انتظار کے بغیر واضح جواب پائیں۔",
      steps: [
        "چیٹ کھولیں اور انگریزی یا رومن اردو میں سوال پوچھیں۔",
        "اسسٹنٹ جواب کے لیے آشیانہ کے ڈیٹا کا استعمال کرتا ہے۔",
        "گفتگو جاری رکھیں یا سیدھے مطابقت رکھنے والی لسٹنگز پر جائیں۔",
      ],
      benefits: [
        "24/7 دستیاب",
        "خرید، فروخت اور کرائے پر رہنمائی",
        "متعلقہ پراپرٹیز کے براہِ راست لنکس",
      ],
      cta: "چیٹ شروع کریں",
    },
    {
      title: "اے آئی فیوچر ڈیولپمنٹ پریڈکٹر",
      short: "ان علاقوں کی نشاندہی کریں جو قیمتیں بڑھنے سے پہلے ترقی کرنے والے ہیں۔",
      overview:
        "نئی سڑکیں، ہاؤسنگ سکیمیں اور کمرشل منصوبے کسی علاقے کی قدر بدل دیتے ہیں۔ پریڈکٹر ترقی کے اشاروں کو دیکھ کر بتاتا ہے کہ اگلی ترقی کہاں متوقع ہے۔",
      steps: [
        "شہر یا کوئی مخصوص علاقہ منتخب کریں۔",
        "اے آئی منصوبہ بند انفراسٹرکچر اور ترقیاتی سرگرمیوں کا جائزہ لیتا ہے۔",
        "آپ کو ترقی کا امکان اور اس کے محرک عوامل نظر آتے ہیں۔",
      ],
      benefits: [
        "ابھرتے علاقوں کی ابتدائی جھلک",
        "انفراسٹرکچر اور منصوبوں کے اشارے",
        "خریداری کا وقت طے کرنے میں مدد",
      ],
      cta: "ترقی کے علاقے دیکھیں",
    },
  ],
};

/* =====================================
   UI TEXT (English + Urdu)
===================================== */

const en = {
  nav: {
    smartSearch: "Smart Search",
    about: "About Aashiana",
    features: "AI Features",
    properties: "Properties",
    contact: "Contact Us",
    addProperty: "Add Property",
    login: "Login",
    settings: "Settings",
    language: "Language",
    menu: "Toggle menu",
  },
  hero: {
    tag: "AI-POWERED REAL ESTATE FOR PAKISTAN",
    a: "Know What a",
    b: "Home is",
    accent: "Truly",
    c: "Worth.",
    p: "Discover the perfect property with Aashiana. Explore verified listings and make smarter real estate decisions with AI-powered insights.",
    explore: "Explore Properties",
    list: "List Your Property",
    more: "Discover More",
  },
  stats: [
    { value: "6", label: "Major cities covered" },
    { value: "8", label: "AI tools in one place" },
    { value: "3", label: "Property types" },
    { value: "24/7", label: "AI chat assistant" },
  ],
  search: {
    eyebrow: "FIND YOUR PERFECT PROPERTY",
    a: "Your Search Starts",
    accent: "Here.",
    p: "Discover properties across Pakistan with intelligent search tools designed to make your journey easier.",
    aiTitle: "AI Smart Search",
    aiSub: "Describe your dream property in your own words",
    aiBadge: "AI POWERED",
    placeholder: "e.g. 4 bedroom house in DHA Lahore under 3 crore...",
    aiLabel: "Describe your ideal property",
    aiButton: "Search with AI",
    try: "Try:",
    suggestions: [
      "5 Marla house in Lahore",
      "Apartment in Karachi",
      "Plot in Islamabad",
      "Shop for rent in Faisalabad",
    ],
    finderTitle: "Search Properties",
    finderSub: "Use filters to find exactly what you need.",
    buy: "Buy",
    rent: "Rent",
    purpose: "Purpose",
    location: "Location",
    locationPh: "City, area or location",
    type: "Property Type",
    allTypes: "All Properties",
    typeOptions: ["Houses", "Apartments", "Plots", "Commercial"],
    maxPrice: "Maximum Price",
    anyPrice: "Any Price",
    prices: ["50 Lac", "1 Crore", "2 Crore", "3 Crore", "5 Crore", "10 Crore"],
    button: "Search",
    trust1: "Explore properties across Pakistan",
    trust2: "Smart search. Better decisions.",
  },
  about: {
    caption: "FIND A PLACE TO CALL HOME",
    floatTitle: "Verified listings",
    floatSub: "Browse with confidence",
    tag: "ABOUT AASHIANA",
    a: "More Than Just",
    b: "Finding a",
    accent: "Property.",
    p1: "At Aashiana, we believe finding the right property should be simple, transparent, and rewarding. Your dream home is more than just a place to live — it is where your future begins.",
    p2: "We combine modern real estate technology with artificial intelligence to help you discover properties, understand market values, compare locations, and make confident property decisions across Pakistan.",
    items: [
      { title: "AI-Powered Insights", text: "Smarter property decisions with AI." },
      { title: "Verified Properties", text: "Explore property listings with confidence." },
      { title: "Smarter Investments", text: "Understand opportunities before investing." },
    ],
    button: "Explore Aashiana",
  },
  features: {
    eyebrow: "AI FEATURES",
    a: "Explore More on",
    accent: "Aashiana.",
    p: "Eight AI tools built to help you search, price, compare and invest with confidence. Select any tool to learn how it works.",
    learn: "Learn more",
    badge: "AI FEATURE",
    how: "How it works",
    get: "What you get",
    close: "Close",
  },
  browse: {
    eyebrow: "BROWSE PROPERTIES",
    a: "Find the Right",
    accent: "Property.",
    p: "Pick a category, then choose the type and size you want.",
    typeLabel: "Property type",
    sizeLabel: "Area size",
    viewAll: (x: string) => `View all ${x}`,
  },
  categories: [
    {
      title: "Homes",
      desc: "Houses and apartments for families, ready to move in.",
    },
    {
      title: "Plots",
      desc: "Residential and investment plots in developing areas.",
    },
    {
      title: "Commercial",
      desc: "Shops, offices and buildings for business use.",
    },
  ],
  locations: {
    eyebrow: "POPULAR LOCATIONS",
    a: "Popular Locations in",
    accent: "Pakistan.",
    p: "Browse listings in the cities people search for most.",
    items: [
      { city: "Karachi", note: "Clifton, DHA, Gulshan-e-Iqbal" },
      { city: "Lahore", note: "DHA, Bahria Town, Gulberg" },
      { city: "Islamabad", note: "F-Sectors, E-11, Bahria Enclave" },
      { city: "Rawalpindi", note: "Bahria Town, Satellite Town" },
      { city: "Faisalabad", note: "Citi Housing, Canal Road" },
      { city: "Peshawar", note: "Hayatabad, University Town" },
    ],
  },
  steps: {
    eyebrow: "HOW IT WORKS",
    a: "Three Steps to",
    accent: "Clarity.",
    p: "From first search to final decision, Aashiana guides you.",
    items: [
      {
        title: "Search in your own words",
        text: "Type what you need, or use filters for city, type and budget.",
      },
      {
        title: "Check what it is worth",
        text: "Run the price check, location score and area comparison.",
      },
      {
        title: "Decide with confidence",
        text: "Review the investment summary, then contact the owner.",
      },
    ],
  },
  cta: {
    eyebrow: "FOR OWNERS & AGENTS",
    title: "Have a property to sell or rent?",
    p: "List it on Aashiana in minutes and put it in front of buyers who are already searching.",
    perks: [
      "List in just a few minutes",
      "Fair-price guidance for your asking price",
      "Reach buyers searching in plain language",
    ],
    button: " Add Your Property",
    note: "Quick and simple",
  },
  footer: {
    p: "Pakistan’s AI-powered real estate platform. Verified listings and smarter insights to help you decide with confidence.",
    explore: "Explore",
    types: "Property Types",
    account: "Account",
    properties: "Properties",
    features: "AI Features",
    locations: "Locations",
    about: "About",
    houses: "Houses",
    apartments: "Apartments",
    plots: "Plots",
    commercial: "Commercial",
    login: "Login",
    add: "Add Property",
    contact: "Contact Us",
    rights: "Aashiana. All rights reserved.",
    made: "Made for Pakistan’s property seekers.",
  },
};

const ur: typeof en = {
  nav: {
    smartSearch: "اسمارٹ سرچ",
    about: "تعارف",
    features: "اے آئی فیچرز",
    properties: "پراپرٹیز",
    contact: "رابطہ کریں",
    addProperty: "پراپرٹی شامل کریں",
    login: "لاگ اِن",
    settings: "سیٹنگز",
    language: "زبان",
    menu: "مینو کھولیں یا بند کریں",
  },
  hero: {
    tag: "پاکستان کے لیے اے آئی سے چلنے والی ریئل اسٹیٹ",
    a: "جانیے گھر کی",
    b: "",
    accent: "اصل",
    c: "قیمت کیا ہے۔",
    p: "آشیانہ کے ساتھ اپنی پسند کی پراپرٹی تلاش کریں۔ تصدیق شدہ لسٹنگز دیکھیں اور اے آئی کی مدد سے جائیداد کے بہتر فیصلے کریں۔",
    explore: "پراپرٹیز دیکھیں",
    list: "اپنی پراپرٹی لسٹ کریں",
    more: "مزید جانیں",
  },
  stats: [
    { value: "6", label: "بڑے شہر" },
    { value: "8", label: "ایک جگہ اے آئی ٹولز" },
    { value: "3", label: "پراپرٹی کی اقسام" },
    { value: "24/7", label: "اے آئی چیٹ اسسٹنٹ" },
  ],
  search: {
    eyebrow: "اپنی بہترین پراپرٹی تلاش کریں",
    a: "آپ کی تلاش شروع ہوتی ہے",
    accent: "یہاں سے۔",
    p: "پاکستان بھر کی پراپرٹیز ذہین سرچ ٹولز کے ذریعے تلاش کریں، جو آپ کے سفر کو آسان بناتے ہیں۔",
    aiTitle: "اے آئی اسمارٹ سرچ",
    aiSub: "اپنے خوابوں کی پراپرٹی اپنے الفاظ میں بیان کریں",
    aiBadge: "اے آئی سے چلنے والا",
    placeholder: "مثلاً: ڈی ایچ اے لاہور میں 3 کروڑ سے کم کا 4 بیڈروم گھر...",
    aiLabel: "اپنی پسندیدہ پراپرٹی بیان کریں",
    aiButton: "اے آئی سے تلاش کریں",
    try: "آزمائیں:",
    suggestions: [
      "لاہور میں 5 مرلہ گھر",
      "کراچی میں اپارٹمنٹ",
      "اسلام آباد میں پلاٹ",
      "فیصل آباد میں کرائے کی دکان",
    ],
    finderTitle: "پراپرٹیز تلاش کریں",
    finderSub: "فلٹرز کے ذریعے اپنی ضرورت کے مطابق تلاش کریں۔",
    buy: "خریدیں",
    rent: "کرائے پر",
    purpose: "مقصد",
    location: "مقام",
    locationPh: "شہر، علاقہ یا مقام",
    type: "پراپرٹی کی قسم",
    allTypes: "تمام پراپرٹیز",
    typeOptions: ["گھر", "اپارٹمنٹس", "پلاٹ", "کمرشل"],
    maxPrice: "زیادہ سے زیادہ قیمت",
    anyPrice: "کوئی بھی قیمت",
    prices: ["50 لاکھ", "1 کروڑ", "2 کروڑ", "3 کروڑ", "5 کروڑ", "10 کروڑ"],
    button: "تلاش کریں",
    trust1: "پاکستان بھر کی پراپرٹیز دیکھیں",
    trust2: "اسمارٹ سرچ۔ بہتر فیصلے۔",
  },
  about: {
    caption: "اپنا گھر تلاش کریں",
    floatTitle: "تصدیق شدہ لسٹنگز",
    floatSub: "اعتماد کے ساتھ دیکھیں",
    tag: "آشیانہ کے بارے میں",
    a: "صرف پراپرٹی",
    b: "تلاش کرنے سے",
    accent: "بڑھ کر۔",
    p1: "آشیانہ میں ہمارا یقین ہے کہ صحیح پراپرٹی کی تلاش آسان، شفاف اور فائدہ مند ہونی چاہیے۔ آپ کا خوابوں کا گھر صرف رہنے کی جگہ نہیں، بلکہ وہ مقام ہے جہاں سے آپ کا مستقبل شروع ہوتا ہے۔",
    p2: "ہم جدید ریئل اسٹیٹ ٹیکنالوجی کو مصنوعی ذہانت کے ساتھ ملاتے ہیں تاکہ آپ پراپرٹیز تلاش کر سکیں، مارکیٹ ویلیو سمجھ سکیں، مقامات کا موازنہ کر سکیں اور پورے پاکستان میں اعتماد کے ساتھ فیصلے کر سکیں۔",
    items: [
      { title: "اے آئی پر مبنی معلومات", text: "اے آئی کے ساتھ بہتر پراپرٹی فیصلے۔" },
      { title: "تصدیق شدہ پراپرٹیز", text: "اعتماد کے ساتھ پراپرٹی لسٹنگز دیکھیں۔" },
      { title: "بہتر سرمایہ کاری", text: "سرمایہ کاری سے پہلے مواقع کو سمجھیں۔" },
    ],
    button: "آشیانہ دریافت کریں",
  },
  features: {
    eyebrow: "اے آئی فیچرز",
    a: "آشیانہ پر",
    accent: "مزید دریافت کریں۔",
    p: "آٹھ اے آئی ٹولز جو آپ کو اعتماد کے ساتھ تلاش، قیمت کی جانچ، موازنہ اور سرمایہ کاری میں مدد دیتے ہیں۔ کسی بھی ٹول کو منتخب کر کے جانیں کہ وہ کیسے کام کرتا ہے۔",
    learn: "مزید جانیں",
    badge: "اے آئی فیچر",
    how: "یہ کیسے کام کرتا ہے",
    get: "آپ کو کیا ملتا ہے",
    close: "بند کریں",
  },
  browse: {
    eyebrow: "پراپرٹیز دیکھیں",
    a: "صحیح",
    accent: "پراپرٹی تلاش کریں۔",
    p: "کیٹیگری منتخب کریں، پھر اپنی پسند کی قسم اور سائز چنیں۔",
    typeLabel: "پراپرٹی کی قسم",
    sizeLabel: "رقبے کا سائز",
    viewAll: (x: string) => `تمام ${x} دیکھیں`,
  },
  categories: [
    {
      title: "گھر",
      desc: "خاندانوں کے لیے گھر اور اپارٹمنٹس، فوراً منتقل ہونے کے لیے تیار۔",
    },
    {
      title: "پلاٹ",
      desc: "ترقی پذیر علاقوں میں رہائشی اور سرمایہ کاری کے پلاٹ۔",
    },
    {
      title: "کمرشل",
      desc: "کاروباری استعمال کے لیے دکانیں، دفاتر اور عمارتیں۔",
    },
  ],
  locations: {
    eyebrow: "مقبول مقامات",
    a: "پاکستان کے",
    accent: "مقبول مقامات۔",
    p: "ان شہروں کی لسٹنگز دیکھیں جنہیں لوگ سب سے زیادہ تلاش کرتے ہیں۔",
    items: [
      { city: "کراچی", note: "کلفٹن، ڈی ایچ اے، گلشنِ اقبال" },
      { city: "لاہور", note: "ڈی ایچ اے، بحریہ ٹاؤن، گلبرگ" },
      { city: "اسلام آباد", note: "ایف سیکٹرز، ای-11، بحریہ انکلیو" },
      { city: "راولپنڈی", note: "بحریہ ٹاؤن، سیٹلائٹ ٹاؤن" },
      { city: "فیصل آباد", note: "سٹی ہاؤسنگ، کینال روڈ" },
      { city: "پشاور", note: "حیات آباد، یونیورسٹی ٹاؤن" },
    ],
  },
  steps: {
    eyebrow: "یہ کیسے کام کرتا ہے",
    a: "تین مراحل میں",
    accent: "مکمل وضاحت۔",
    p: "پہلی تلاش سے حتمی فیصلے تک، آشیانہ آپ کی رہنمائی کرتا ہے۔",
    items: [
      {
        title: "اپنے الفاظ میں تلاش کریں",
        text: "اپنی ضرورت لکھیں، یا شہر، قسم اور بجٹ کے فلٹرز استعمال کریں۔",
      },
      {
        title: "قیمت کی جانچ کریں",
        text: "پرائس چیک، لوکیشن اسکور اور علاقوں کا موازنہ چلائیں۔",
      },
      {
        title: "اعتماد سے فیصلہ کریں",
        text: "سرمایہ کاری کا خلاصہ دیکھیں، پھر مالک سے رابطہ کریں۔",
      },
    ],
  },
  cta: {
    eyebrow: "مالکان اور ایجنٹس کے لیے",
    title: "کیا آپ کے پاس بیچنے یا کرائے پر دینے کے لیے پراپرٹی ہے؟",
    p: "آشیانہ پر چند منٹ میں لسٹ کریں اور اسے ان خریداروں تک پہنچائیں جو پہلے ہی تلاش کر رہے ہیں۔",
    perks: [
      "چند منٹ میں لسٹ کریں",
      "آپ کی مطلوبہ قیمت کے لیے مناسب قیمت کی رہنمائی",
      "سادہ زبان میں تلاش کرنے والے خریداروں تک پہنچیں",
    ],
    button: "+ اپنی پراپرٹی شامل کریں",
    note: "آسان اور تیز",
  },
  footer: {
    p: "پاکستان کا اے آئی سے چلنے والا ریئل اسٹیٹ پلیٹ فارم۔ تصدیق شدہ لسٹنگز اور بہتر معلومات تاکہ آپ اعتماد سے فیصلہ کر سکیں۔",
    explore: "دریافت کریں",
    types: "پراپرٹی کی اقسام",
    account: "اکاؤنٹ",
    properties: "پراپرٹیز",
    features: "اے آئی فیچرز",
    locations: "مقامات",
    about: "ہمارے بارے میں",
    houses: "گھر",
    apartments: "اپارٹمنٹس",
    plots: "پلاٹ",
    commercial: "کمرشل",
    login: "لاگ اِن",
    add: "پراپرٹی شامل کریں",
    contact: "رابطہ کریں",
    rights: "آشیانہ۔ جملہ حقوق محفوظ ہیں۔",
    made: "پاکستان کے پراپرٹی تلاش کرنے والوں کے لیے۔",
  },
};

const UI: Record<Lang, typeof en> = { en, ur };

const STORAGE_KEY = "aashiana-lang";

/* =====================================
   SMALL ICON COMPONENTS
===================================== */

function GearIcon() {
  return (
    <svg
      className="gear-icon"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/* =====================================
   PAGE
===================================== */

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [purpose, setPurpose] = useState<"buy" | "rent">("buy");
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const settingsRef = useRef<HTMLDivElement>(null);

  const t = UI[lang];
  const rtl = lang === "ur";
  const arrow = rtl ? "←" : "→";
  const activeFeature =
    activeIdx !== null
      ? { meta: FEATURE_META[activeIdx], text: FEATURE_TEXT[lang][activeIdx] }
      : null;

  const sizeLabel = (s: SizeOption) => `${s.n} ${UNITS[lang][s.unit]}`;

  // Restore saved language
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "ur") setLang(saved);
    } catch {
      /* storage unavailable */
    }
  }, []);

  // Apply language + direction to the whole document
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ur" ? "rtl" : "ltr";
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  // Reading progress bar
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Cards slide in as they enter the screen
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;

    const root = document.documentElement;
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).setAttribute("data-in", "");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    root.classList.add("reveal-ready");
    targets.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);

  // Feature modal: lock scroll + Escape
  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIdx]);

  // Settings menu + mobile menu: outside click + Escape
  useEffect(() => {
    if (!settingsOpen && !menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSettingsOpen(false);
        setMenuOpen(false);
      }
    };
    const onDown = (e: MouseEvent) => {
      if (
        settingsOpen &&
        settingsRef.current &&
        !settingsRef.current.contains(e.target as Node)
      ) {
        setSettingsOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onDown);
    };
  }, [settingsOpen, menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const delay = (ms: number) => ({ "--d": `${ms}ms` } as CSSProperties);

  return (
    <main className="home-page">
      <div className="scroll-progress" style={{ width: `${progress}%` }} />

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="hero-section">
        <div className="hero-overlay"></div>

        <nav
          className={`navbar ${menuOpen ? "menu-open" : ""}`}
          aria-label="Main"
        >
          <Link href="/" className="logo" onClick={closeMenu}>
            آشیانہ
          </Link>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            <Link href="/#search" onClick={closeMenu}>
              {t.nav.smartSearch}
            </Link>
            <Link href="/#about" onClick={closeMenu}>
              {t.nav.about}
            </Link>
            <Link href="/#features" onClick={closeMenu}>
              {t.nav.features}
            </Link>
            <Link href="/#browse" onClick={closeMenu}>
              {t.nav.properties}
            </Link>
            <Link href="/contact" onClick={closeMenu}>
              {t.nav.contact}
            </Link>
            <Link
              href="/properties/add"
              className="nav-links-add"
              onClick={closeMenu}
            >
              + {t.nav.addProperty}
            </Link>
          </div>

          <div className="nav-buttons">
            {/* SETTINGS (left of Add Property) */}
            <div className="settings-wrap" ref={settingsRef}>
              <button
                type="button"
                className={`settings-btn ${settingsOpen ? "open" : ""}`}
                aria-haspopup="menu"
                aria-expanded={settingsOpen}
                aria-label={t.nav.settings}
                onClick={() => setSettingsOpen((v) => !v)}
              >
                <GearIcon />
                <span className="settings-label">{t.nav.settings}</span>
              </button>

              {settingsOpen && (
                <div className="settings-panel" role="menu">
                  <div className="settings-panel-head">
                    <GlobeIcon />
                    <span>{t.nav.language}</span>
                  </div>

                  {LANGS.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      role="menuitemradio"
                      aria-checked={lang === l.code}
                      className={`lang-option ${lang === l.code ? "on" : ""}`}
                      onClick={() => {
                        setLang(l.code);
                        setSettingsOpen(false);
                      }}
                    >
                      <span className="lang-name">{l.name}</span>
                      <span className="lang-code">{l.sub}</span>
                      <span className="lang-check">
                        {lang === l.code && <CheckIcon />}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link href="/login" className="add-property-btn">
              
              {t.nav.addProperty}
            </Link>

            <Link href="/login" className="login-btn">
  Login
</Link>

            <button
              type="button"
              className="menu-toggle"
              aria-label={t.nav.menu}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </nav>

        <div className="hero-inner">
          <div className="hero-content">
            <span className="hero-tag">
              
              {t.hero.tag}
            </span>

            <h1>
              {t.hero.a}
              <br />
              {t.hero.b} <span className="truly-text">{t.hero.accent}</span>
              <br />
              {t.hero.c}
            </h1>

            <p>{t.hero.p}</p>

            <div className="hero-actions">
              <Link href="/properties" className="explore-btn">
                {t.hero.explore}
                
              </Link>

          

              <Link href="/#about" className="learn-btn">
                {t.hero.more} <span>{arrow}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          STATS STRIP
      ===================================== */}

      <section className="stats-strip">
        <div className="stats-inner">
          {t.stats.map((s) => (
            <div key={s.label} className="stat-card">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================
          PROPERTY SEARCH SECTION
      ===================================== */}

      <section className="property-search-section" id="search">
        <div className="search-container">
          <div className="search-heading" data-reveal>
            <span className="search-eyebrow">{t.search.eyebrow}</span>
            <h2>
              {t.search.a} <span>{t.search.accent}</span>
            </h2>
            <p>{t.search.p}</p>
          </div>

          {/* AI SMART SEARCH */}
          <div className="ai-search-card" data-reveal>
            <div className="ai-search-header">
              <div className="ai-search-title">
                <div className="ai-icon">✧</div>
                <div>
                  <h3>{t.search.aiTitle}</h3>
                  <p>{t.search.aiSub}</p>
                </div>
              </div>
              <span className="ai-badge">{t.search.aiBadge}</span>
            </div>

            <form action="/properties" method="GET" className="ai-search-form">
              <div className="ai-input-wrapper">
                <span className="ai-input-icon">✧</span>
                <input
                  type="text"
                  name="q"
                  placeholder={t.search.placeholder}
                  aria-label={t.search.aiLabel}
                  required
                />
              </div>

              <button type="submit" className="ai-search-button">
  <span>{t.search.aiButton}</span>
</button>
            </form>

            <div className="ai-search-suggestions">
              <span>{t.search.try}</span>
              {t.search.suggestions.map((s, i) => (
                <Link key={SUGGESTION_HREFS[i]} href={SUGGESTION_HREFS[i]}>
                  {s}
                </Link>
              ))}
            </div>
          </div>

          {/* NORMAL PROPERTY SEARCH */}
          <div className="normal-search-card" data-reveal>
            <div className="normal-search-heading">
              <div>
                <h3>{t.search.finderTitle}</h3>
                <p>{t.search.finderSub}</p>
              </div>

              <div
                className="purpose-tabs"
                role="tablist"
                aria-label={t.search.purpose}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={purpose === "buy"}
                  className={purpose === "buy" ? "on" : ""}
                  onClick={() => setPurpose("buy")}
                >
                  {t.search.buy}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={purpose === "rent"}
                  className={purpose === "rent" ? "on" : ""}
                  onClick={() => setPurpose("rent")}
                >
                  {t.search.rent}
                </button>
              </div>
            </div>

            <form
              action="/properties"
              method="GET"
              className="normal-search-form"
            >
              <input type="hidden" name="purpose" value={purpose} />

              <div className="search-field location-field">
                <label htmlFor="location">{t.search.location}</label>
                <input
                  id="location"
                  type="text"
                  name="location"
                  placeholder={t.search.locationPh}
                />
              </div>

              <div className="search-field type-field">
                <label htmlFor="propertyType">{t.search.type}</label>
                <select id="propertyType" name="type" defaultValue="">
                  <option value="">{t.search.allTypes}</option>
                  <option value="house">{t.search.typeOptions[0]}</option>
                  <option value="apartment">{t.search.typeOptions[1]}</option>
                  <option value="plot">{t.search.typeOptions[2]}</option>
                  <option value="commercial">{t.search.typeOptions[3]}</option>
                </select>
              </div>

              <div className="search-field price-field">
                <label htmlFor="maxPrice">{t.search.maxPrice}</label>
                <select id="maxPrice" name="maxPrice" defaultValue="">
                  <option value="">{t.search.anyPrice}</option>
                  {PRICE_VALUES.map((v, i) => (
                    <option key={v} value={v}>
                      {t.search.prices[i]}
                    </option>
                  ))}
                </select>
              </div>

              <button type="submit" className="normal-search-button">
  <span>{t.search.button}</span>
</button>
            </form>
          </div>

          <div className="search-trust">
            <span>✓</span>
            {t.search.trust1}
            <span className="trust-divider">|</span>
            {t.search.trust2}
          </div>
        </div>
      </section>

      {/* =====================================
          ABOUT AASHIANA SECTION
      ===================================== */}

      <section className="about-section" id="about">
        <div className="about-container">
          <div className="about-image-wrapper" data-reveal>
            <div className="about-image"></div>
            <div className="about-image-overlay"></div>

           

            <div className="about-image-caption">
              <span className="caption-line"></span>
              <span>{t.about.caption}</span>
            </div>
          </div>

          <div className="about-content" data-reveal style={delay(120)}>
            <span className="about-tag">
              <span></span>
              {t.about.tag}
            </span>

            <h2>
              {t.about.a}
              <br />
              {t.about.b} <span>{t.about.accent}</span>
            </h2>

            <p className="about-description">{t.about.p1}</p>
            <p className="about-description secondary-description">
              {t.about.p2}
            </p>

            <div className="about-features">
              {t.about.items.map((it, i) => (
                <div className="about-feature" key={it.title}>
                  <div className="feature-icon">{["✧", "⌂", "↗"][i]}</div>
                  <div>
                    <h3>{it.title}</h3>
                    <p>{it.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link href="/properties" className="about-btn">
              {t.about.button}
             
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================
          AI FEATURES
      ===================================== */}

      <section className="features-section" id="features">
        <div className="section-container">
          <div className="section-heading" data-reveal>
            <span className="search-eyebrow">{t.features.eyebrow}</span>
            <h2>
              {t.features.a} <span>{t.features.accent}</span>
            </h2>
            <p>{t.features.p}</p>
          </div>

          <div className="features-grid">
            {FEATURE_META.map((meta, i) => {
              const f = FEATURE_TEXT[lang][i];
              return (
                <button
                  key={meta.id}
                  type="button"
                  className="feature-card"
                  onClick={() => setActiveIdx(i)}
                  aria-haspopup="dialog"
                  data-reveal
                  style={delay((i % 4) * 70)}
                >
                  <span className="feature-card-icon">{meta.icon}</span>
                  <h3>{f.title}</h3>
                  <p>{f.short}</p>
                  <span className="feature-card-link">
                    {t.features.learn} <span>{arrow}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================
          FIND THE RIGHT PROPERTY
          (types + area sizes)
      ===================================== */}

      <section className="browse-section" id="browse">
        <div className="section-container">
          <div className="section-heading" data-reveal>
            <span className="search-eyebrow">{t.browse.eyebrow}</span>
            <h2>
              {t.browse.a} <span>{t.browse.accent}</span>
            </h2>
            <p>{t.browse.p}</p>
          </div>

          <div className="browse-grid">
            {CATEGORY_META.map((c, i) => {
              const txt = t.categories[i];
              return (
                <article
                  key={c.id}
                  className="browse-card"
                  data-reveal
                  style={delay(i * 90)}
                >
                  <div className="browse-head">
                    <span className="browse-icon">{c.icon}</span>
                    <div>
                      <h3>{txt.title}</h3>
                      <p>{txt.desc}</p>
                    </div>
                  </div>

                  <div className="browse-group">
                    <h4>{t.browse.typeLabel}</h4>
                    <div className="chip-row">
                      {c.types.map((ty) => (
                        <Link
                          key={ty.q}
                          href={`/properties?${ty.q}`}
                          className="chip"
                        >
                          {ty[lang]}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="browse-group">
                    <h4>{t.browse.sizeLabel}</h4>
                    <div className="chip-row">
                      {c.sizes.map((s) => (
                        <Link
                          key={`${s.n}-${s.unit}`}
                          href={`/properties?${c.base}&size=${s.n.replace(
                            ",",
                            ""
                          )}-${s.unit}`}
                          className="chip chip-size"
                        >
                          {sizeLabel(s)}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <Link href={c.href} className="browse-all">
                    {t.browse.viewAll(txt.title)}
                    <span className="browse-arrow">{arrow}</span>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================
          POPULAR LOCATIONS
      ===================================== */}

      <section className="locations-section" id="locations">
        <div className="section-container">
          <div className="section-heading" data-reveal>
            <span className="search-eyebrow">{t.locations.eyebrow}</span>
            <h2>
              {t.locations.a} <span>{t.locations.accent}</span>
            </h2>
            <p>{t.locations.p}</p>
          </div>

          <div className="locations-grid">
            {LOCATION_META.map((l, i) => (
              <Link
                key={l.q}
                href={`/properties?location=${encodeURIComponent(l.q)}`}
                className="location-card"
                data-reveal
                style={delay((i % 3) * 70)}
              >
                <div>
                  <h3>{t.locations.items[i].city}</h3>
                  <p>{t.locations.items[i].note}</p>
                </div>
                <span className="location-arrow">{arrow}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          HOW IT WORKS
      ===================================== */}

      <section className="steps-section" id="how">
        <div className="section-container">
          <div className="section-heading" data-reveal>
            <span className="search-eyebrow">{t.steps.eyebrow}</span>
            <h2>
              {t.steps.a} <span>{t.steps.accent}</span>
            </h2>
            <p>{t.steps.p}</p>
          </div>

          <div className="steps-grid">
            {t.steps.items.map((s, i) => (
              <div
                key={s.title}
                className="step-card"
                data-reveal
                style={delay(i * 100)}
              >
                <span className="step-num">{`0${i + 1}`}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          LIST YOUR PROPERTY CTA
      ===================================== */}

      <section className="list-cta-section" id="list">
        <div className="list-cta" data-reveal>
          <div className="list-cta-text">
            <span className="search-eyebrow light">{t.cta.eyebrow}</span>
            <h2>{t.cta.title}</h2>
            <p>{t.cta.p}</p>
            <ul className="list-cta-perks">
              {t.cta.perks.map((p) => (
                <li key={p}>
                  <span>✓</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="list-cta-action">
            <Link href="/properties/add" className="explore-btn cta-big">
              {t.cta.button}
            </Link>
            <small>{t.cta.note}</small>
          </div>
        </div>
      </section>

      {/* =====================================
          FOOTER
      ===================================== */}

      <footer className="site-footer">
        <div className="footer-container">
          <div className="footer-brand">
            <Link href="/" className="logo">
              آشیانہ
            </Link>
            <p>{t.footer.p}</p>
            <Link href="/properties/add" className="footer-add">
              + {t.footer.add}
            </Link>
          </div>

          <div className="footer-col">
            <h4>{t.footer.explore}</h4>
            <Link href="/properties">{t.footer.properties}</Link>
            <Link href="/#features">{t.footer.features}</Link>
            <Link href="/#locations">{t.footer.locations}</Link>
            <Link href="/#about">{t.footer.about}</Link>
          </div>

          <div className="footer-col">
            <h4>{t.footer.types}</h4>
            <Link href="/properties?type=house">{t.footer.houses}</Link>
            <Link href="/properties?type=apartment">{t.footer.apartments}</Link>
            <Link href="/properties?type=plot">{t.footer.plots}</Link>
            <Link href="/properties?type=commercial">{t.footer.commercial}</Link>
          </div>

          <div className="footer-col">
            <h4>{t.footer.account}</h4>
            <Link href="/auth/login">{t.footer.login}</Link>
            <Link href="/properties/add">{t.footer.add}</Link>
            <Link href="/contact">{t.footer.contact}</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {t.footer.rights}
          </span>
          <span>{t.footer.made}</span>
        </div>
      </footer>

      {/* Floating add button (mobile) */}
      <Link
        href="/properties/add"
        className="fab-add"
        aria-label={t.nav.addProperty}
      >
        <span>+</span>
        <b>{t.nav.addProperty}</b>
      </Link>

      {/* =====================================
          FEATURE MODAL
      ===================================== */}

      {activeFeature && (
        <div
          className="modal-backdrop"
          onClick={() => setActiveIdx(null)}
          role="presentation"
        >
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="feature-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setActiveIdx(null)}
              aria-label={t.features.close}
            >
              ×
            </button>

            <div className="modal-head">
              <span className="feature-card-icon">{activeFeature.meta.icon}</span>
              <div>
                <span className="ai-badge">{t.features.badge}</span>
                <h3 id="feature-modal-title">{activeFeature.text.title}</h3>
              </div>
            </div>

            <p className="modal-overview">{activeFeature.text.overview}</p>

            <div className="modal-block">
              <h4>{t.features.how}</h4>
              <ol>
                {activeFeature.text.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>

            <div className="modal-block">
              <h4>{t.features.get}</h4>
              <ul>
                {activeFeature.text.benefits.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>

            <div className="modal-actions">
              <Link
                href={activeFeature.meta.href}
                className="explore-btn"
                onClick={() => setActiveIdx(null)}
              >
                {activeFeature.text.cta}
              </Link>
              <button
                type="button"
                className="modal-secondary"
                onClick={() => setActiveIdx(null)}
              >
                {t.features.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}