import CalculatorSettings from '../models/CalculatorSettings.js';
import CalculatorService from '../models/CalculatorService.js';
import { isDbConnected, getJsonData } from '../utils/jsonStore.js';

const FALLBACK_SETTINGS = {
  baseRatePerSqFt: 1250,
  currency: 'INR',
  currencySymbol: '₹',
  propertyCategories: [
    { id: '1bhk', multiplier: 1.0 },
    { id: '2bhk', multiplier: 1.0 },
    { id: '3bhk', multiplier: 1.0 },
    { id: '4bhk', multiplier: 1.05 },
  ],
  disclaimerText:
    'This is an indicative estimate based on the information provided. Final pricing may vary depending on project requirements, material selections, design specifications and site conditions. Please contact Architecture Wonders for a detailed quotation.',
};

const FALLBACK_SERVICES = [
  { name: 'Modular Kitchen with German Hardware', slug: 'modular-kitchen', ratePerSqFt: 450, isActive: true },
  { name: 'Floor-to-Ceiling Wardrobes & Storage', slug: 'wardrobes-storage', ratePerSqFt: 380, isActive: true },
  { name: 'False Ceiling & Architectural Lighting', slug: 'false-ceiling-lighting', ratePerSqFt: 220, isActive: true },
  { name: 'Premium Flooring & Surface Finishes', slug: 'flooring-finishes', ratePerSqFt: 320, isActive: true },
  { name: 'Luxury Wall Emulsions & Fluted Panelling', slug: 'painting-panelling', ratePerSqFt: 180, isActive: true },
];

export const calculateInteriorEstimate = async ({
  areaSqFt,
  propertyCategory,
  propertyType,
  selectedServiceSlugs = [],
}) => {
  const parsedArea = Number(areaSqFt);
  if (!parsedArea || isNaN(parsedArea) || parsedArea <= 0) {
    throw new Error('Valid positive square footage area is required.');
  }

  let settings = null;
  if (isDbConnected()) {
    try {
      settings = await CalculatorSettings.findOne();
    } catch (e) {
      console.warn('[Calculation Service] Failed fetching DB settings, using fallback');
    }
  } else {
    settings = getJsonData('calculatorSettings', FALLBACK_SETTINGS);
  }
  if (!settings) settings = FALLBACK_SETTINGS;

  const categoryConfig = settings.propertyCategories?.find(
    (c) => c.id === propertyCategory?.toLowerCase()
  );
  const multiplier = categoryConfig && categoryConfig.multiplier ? categoryConfig.multiplier : 1.0;

  const effectiveBaseRate = Math.round(Number(settings.baseRatePerSqFt) * multiplier);
  const baseCost = Math.round(parsedArea * effectiveBaseRate);

  let additionalServices = [];
  let additionalServicesRateSum = 0;

  if (Array.isArray(selectedServiceSlugs) && selectedServiceSlugs.length > 0) {
    let activeServices = [];
    if (isDbConnected()) {
      try {
        activeServices = await CalculatorService.find({
          isActive: true,
          $or: [
            { slug: { $in: selectedServiceSlugs } },
            { name: { $in: selectedServiceSlugs } },
          ],
        });
      } catch (e) {
        console.warn('[Calculation Service] Failed querying additional services from DB');
      }
    } else {
      const jsonList = getJsonData('calculatorServices', FALLBACK_SERVICES);
      activeServices = jsonList.filter(
        (s) =>
          s.isActive !== false &&
          (selectedServiceSlugs.includes(s.slug) || selectedServiceSlugs.includes(s.name))
      );
    }

    if (activeServices.length === 0 && !isDbConnected()) {
      activeServices = FALLBACK_SERVICES.filter(
        (s) => selectedServiceSlugs.includes(s.slug) || selectedServiceSlugs.includes(s.name)
      );
    }

    additionalServices = activeServices.map((svc) => {
      const rate = Number(svc.ratePerSqFt) || 0;
      const svcCost = Math.round(parsedArea * rate);
      additionalServicesRateSum += rate;
      return {
        name: svc.name,
        slug: svc.slug,
        ratePerSqFt: rate,
        cost: svcCost,
      };
    });
  }

  const additionalServicesCost = Math.round(parsedArea * additionalServicesRateSum);
  const estimatedGrandTotal = baseCost + additionalServicesCost;

  return {
    areaSqFt: parsedArea,
    propertyCategory: propertyCategory || 'Custom',
    propertyType: propertyType || 'Residential',
    baseRatePerSqFt: effectiveBaseRate,
    baseCost,
    selectedServices: additionalServices,
    additionalServicesCost,
    estimatedGrandTotal,
    currency: settings.currency || 'INR',
    currencySymbol: settings.currencySymbol || '₹',
    disclaimer: settings.disclaimerText || FALLBACK_SETTINGS.disclaimerText,
  };
};
