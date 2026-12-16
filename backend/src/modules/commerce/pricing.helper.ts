export interface PricingInput {
  basePricePaise: number;
  gstRatePct?: number;
  discountType?: 'percent' | 'flat_paise';
  discountValue?: number;
  customerStateCode?: string;
  sellerStateCode?: string; // e.g. '09' for UP / '07' for Delhi
}

export interface PricingBreakdown {
  subtotalPaise: number;
  discountPaise: number;
  taxablePaise: number;
  gstPaise: number;
  cgstPaise: number;
  sgstPaise: number;
  igstPaise: number;
  totalPaise: number;
}

export function calculateGstPricing(input: PricingInput): PricingBreakdown {
  const subtotalPaise = Math.max(0, Math.round(input.basePricePaise));
  let discountPaise = 0;

  if (input.discountType === 'percent' && input.discountValue) {
    discountPaise = Math.round((subtotalPaise * Math.min(100, Math.max(0, input.discountValue))) / 100);
  } else if (input.discountType === 'flat_paise' && input.discountValue) {
    discountPaise = Math.min(subtotalPaise, Math.max(0, Math.round(input.discountValue)));
  }

  const taxablePaise = Math.max(0, subtotalPaise - discountPaise);
  const gstRate = input.gstRatePct ?? 18;
  const gstPaise = Math.round((taxablePaise * gstRate) / 100);

  const isIntraState =
    Boolean(input.customerStateCode) &&
    Boolean(input.sellerStateCode) &&
    input.customerStateCode === input.sellerStateCode;

  const cgstPaise = isIntraState ? Math.floor(gstPaise / 2) : 0;
  const sgstPaise = isIntraState ? gstPaise - cgstPaise : 0;
  const igstPaise = isIntraState ? 0 : gstPaise;

  return {
    subtotalPaise,
    discountPaise,
    taxablePaise,
    gstPaise,
    cgstPaise,
    sgstPaise,
    igstPaise,
    totalPaise: taxablePaise + gstPaise,
  };
}
