"use client";

import { useState } from "react";
import { formatPrice } from "@/lib/realestate/format";

export default function MortgageCalculator({ price }: { price: number }) {
  const [downPercent, setDownPercent] = useState(20);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const principal = price * (1 - downPercent / 100);
  const monthlyRate = rate / 100 / 12;
  const months = years * 12;
  const emi =
    monthlyRate > 0
      ? (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1)
      : principal / months;

  return (
    <div className="space-y-4 border hairline bg-white p-6">
      <h2 className="font-display text-2xl">EMI calculator</h2>

      <label className="block text-sm">
        Down payment: <strong>{downPercent}%</strong> (
        {formatPrice(price * (downPercent / 100))})
        <input
          type="range"
          min={10}
          max={90}
          value={downPercent}
          onChange={(e) => setDownPercent(Number(e.target.value))}
          className="mt-1 w-full accent-black"
        />
      </label>

      <label className="block text-sm">
        Interest rate: <strong>{rate}% p.a.</strong>
        <input
          type="range"
          min={6}
          max={14}
          step={0.1}
          value={rate}
          onChange={(e) => setRate(Number(e.target.value))}
          className="mt-1 w-full accent-black"
        />
      </label>

      <label className="block text-sm">
        Tenure: <strong>{years} years</strong>
        <input
          type="range"
          min={5}
          max={30}
          value={years}
          onChange={(e) => setYears(Number(e.target.value))}
          className="mt-1 w-full accent-black"
        />
      </label>

      <div className="border hairline bg-neutral-50 p-4 text-center">
        <p className="text-sm text-neutral-500">Estimated monthly EMI</p>
        <p className="text-2xl font-bold">{formatPrice(Math.round(emi))}</p>
        <p className="mt-1 text-xs text-neutral-400">
          Loan {formatPrice(Math.round(principal))} · indicative only
        </p>
      </div>
    </div>
  );
}
