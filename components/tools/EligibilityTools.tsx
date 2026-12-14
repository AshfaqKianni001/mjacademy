"use client";

import React, { useState } from "react";
import { Calendar, Scale } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export function EligibilityTools() {
  // Age Calculator State
  const [dob, setDob] = useState("2005-05-15");
  const [targetDate, setTargetDate] = useState("2026-11-01");

  // BMI Calculator State
  const [feet, setFeet] = useState("5");
  const [inches, setInches] = useState("7");
  const [weightKg, setWeightKg] = useState("62");

  const calculateAge = () => {
    const birth = new Date(dob);
    const ref = new Date(targetDate);
    if (isNaN(birth.getTime()) || isNaN(ref.getTime()) || ref < birth) {
      return null;
    }
    let years = ref.getFullYear() - birth.getFullYear();
    let months = ref.getMonth() - birth.getMonth();
    let days = ref.getDate() - birth.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(ref.getFullYear(), ref.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    return { years, months, days };
  };

  const calculateBmi = () => {
    const f = parseFloat(feet) || 0;
    const i = parseFloat(inches) || 0;
    const kg = parseFloat(weightKg) || 0;
    const totalInches = f * 12 + i;
    const meters = totalInches * 0.0254;
    if (meters <= 0 || kg <= 0) return null;
    const bmi = kg / (meters * meters);
    let status = "Normal Weight";
    if (bmi < 18.5) status = "Underweight";
    else if (bmi >= 25 && bmi < 30) status = "Overweight";
    else if (bmi >= 30) status = "Obese";
    return { bmi: bmi.toFixed(1), status, cm: Math.round(meters * 100) };
  };

  const ageResult = calculateAge();
  const bmiResult = calculateBmi();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Age Calculator */}
      <Card className="p-6 md:p-8">
        <div className="flex items-center gap-2.5 mb-4">
          <Calendar className="h-6 w-6 text-gold" aria-hidden="true" />
          <h2 className="font-heading text-2xl font-bold text-green-900">
            Exact Age Calculator
          </h2>
        </div>
        <p className="text-sm text-gray-600 mb-5">
          Calculate your exact age in years, months, and days against any
          course cut-off date announced in official advertisements.
        </p>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="dob-input"
              className="block text-sm font-semibold text-gray-800 mb-1"
            >
              Date of Birth
            </label>
            <input
              id="dob-input"
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
            />
          </div>
          <div>
            <label
              htmlFor="target-date-input"
              className="block text-sm font-semibold text-gray-800 mb-1"
            >
              Reference / Cut-off Date
            </label>
            <input
              id="target-date-input"
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
            />
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-green-50 border border-green-700/15 p-4">
          {ageResult ? (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-green-700">
                Calculated Age
              </p>
              <p className="font-heading text-2xl font-bold text-green-900 mt-1">
                {ageResult.years} Years, {ageResult.months} Months,{" "}
                {ageResult.days} Days
              </p>
            </div>
          ) : (
            <p className="text-sm text-red-700">
              Please enter a valid date of birth earlier than the reference date.
            </p>
          )}
        </div>
      </Card>

      {/* BMI Calculator */}
      <Card className="p-6 md:p-8">
        <div className="flex items-center gap-2.5 mb-4">
          <Scale className="h-6 w-6 text-gold" aria-hidden="true" />
          <h2 className="font-heading text-2xl font-bold text-green-900">
            BMI & Height Checker
          </h2>
        </div>
        <p className="text-sm text-gray-600 mb-5">
          Check your Body Mass Index (BMI) and height in centimeters to prepare
          for preliminary medical screening.
        </p>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label
              htmlFor="feet-input"
              className="block text-sm font-semibold text-gray-800 mb-1"
            >
              Feet
            </label>
            <input
              id="feet-input"
              type="number"
              min="3"
              max="7"
              value={feet}
              onChange={(e) => setFeet(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
            />
          </div>
          <div>
            <label
              htmlFor="inches-input"
              className="block text-sm font-semibold text-gray-800 mb-1"
            >
              Inches
            </label>
            <input
              id="inches-input"
              type="number"
              min="0"
              max="11"
              value={inches}
              onChange={(e) => setInches(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
            />
          </div>
          <div>
            <label
              htmlFor="weight-input"
              className="block text-sm font-semibold text-gray-800 mb-1"
            >
              Weight (kg)
            </label>
            <input
              id="weight-input"
              type="number"
              min="30"
              max="180"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
            />
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-green-50 border border-green-700/15 p-4">
          {bmiResult ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-green-700">
                  Your BMI ({bmiResult.cm} cm)
                </p>
                <p className="font-heading text-2xl font-bold text-green-900 mt-1">
                  {bmiResult.bmi} kg/m²
                </p>
              </div>
              <Badge
                variant={
                  bmiResult.status === "Normal Weight" ? "green" : "warning"
                }
              >
                {bmiResult.status}
              </Badge>
            </div>
          ) : (
            <p className="text-sm text-red-700">
              Enter valid height and weight values.
            </p>
          )}
        </div>
      </Card>
    </div>
  );
}

