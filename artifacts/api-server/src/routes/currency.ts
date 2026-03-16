import { Router, type IRouter } from "express";
import {
  ConvertCurrencyQueryParams,
  ConvertCurrencyResponse,
  GetCurrencyRatesQueryParams,
  GetCurrencyRatesResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const EXCHANGE_RATES: Record<string, Record<string, number>> = {
  USD: { JPY: 149.85, EUR: 0.92, GBP: 0.79, KRW: 1345.50, CNY: 7.24, AUD: 1.53, CAD: 1.36, THB: 35.80 },
  EUR: { USD: 1.09, JPY: 163.12, GBP: 0.86, KRW: 1464.08, CNY: 7.88, AUD: 1.66, CAD: 1.48, THB: 38.97 },
  GBP: { USD: 1.27, EUR: 1.16, JPY: 189.67, KRW: 1702.41, CNY: 9.17, AUD: 1.93, CAD: 1.72, THB: 45.31 },
  JPY: { USD: 0.00667, EUR: 0.00613, GBP: 0.00527, KRW: 8.98, CNY: 0.0483, AUD: 0.0102, CAD: 0.00907 },
};

function getRate(from: string, to: string): number {
  if (from === to) return 1;
  return EXCHANGE_RATES[from]?.[to] ?? 1;
}

router.get("/currency/convert", (req, res) => {
  const params = ConvertCurrencyQueryParams.parse(req.query);
  const rate = getRate(params.from, params.to);
  const result = Math.round(params.amount * rate * 100) / 100;
  res.json(ConvertCurrencyResponse.parse({
    from: params.from,
    to: params.to,
    amount: params.amount,
    result,
    rate,
    updatedAt: new Date().toISOString(),
  }));
});

router.get("/currency/rates", (req, res) => {
  const params = GetCurrencyRatesQueryParams.parse(req.query);
  const rates = EXCHANGE_RATES[params.base] ?? {};
  res.json(GetCurrencyRatesResponse.parse({
    base: params.base,
    rates,
    updatedAt: new Date().toISOString(),
  }));
});

export default router;
