"use client";

import React, { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function SharedPulseMethodApp() {
  // Monthly Essentials
  const [me, setMe] = useState(4000);
  const [editingME, setEditingME] = useState(false);

  const [housing, setHousing] = useState("");
  const [utilities, setUtilities] = useState("");
  const [groceries, setGroceries] = useState("");
  const [insurance, setInsurance] = useState("");
  const [debt, setDebt] = useState("");
  const [transportation, setTransportation] = useState("");
  const [childcare, setChildcare] = useState("");

  // Weekly Pulse: prompts
  const [partnerOneFeeling, setPartnerOneFeeling] = useState("5");
  const [partnerTwoFeeling, setPartnerTwoFeeling] = useState("5");
  const [oneDecision, setOneDecision] = useState("");
  const [moneyWin, setMoneyWin] = useState("");
  const [planAhead, setPlanAhead] = useState("");

  // Weekly Inputs
  const [checking, setChecking] = useState("");
  const [savings, setSavings] = useState("");
  const [bills14, setBills14] = useState("");
  const [incomeSinceLast, setIncomeSinceLast] = useState("");
  const [largeBill30, setLargeBill30] = useState("");

  const cushion = useMemo(() => {
    return (
      (Number(checking) || 0) +
      (Number(savings) || 0) -
      (Number(bills14) || 0) -
      (Number(largeBill30) || 0)
    );
  }, [checking, savings, bills14, largeBill30]);

  const mode = useMemo(() => {
    if (cushion < 0.5 * me) return "PROTECT";
    if (cushion <= 1.0 * me) return "FLOW";
    return "GROW";
  }, [cushion, me]);

  const growCap = 1.1 * me;
  const growExcess = cushion > growCap ? cushion - growCap : 0;
  const flowTransfer = (Number(incomeSinceLast) || 0) * 0.25;

  const saveME = () => {
    const total =
      (Number(housing) || 0) +
      (Number(utilities) || 0) +
      (Number(groceries) || 0) +
      (Number(insurance) || 0) +
      (Number(debt) || 0) +
      (Number(transportation) || 0) +
      (Number(childcare) || 0);
    setMe(total);
    setEditingME(false);
  };

  const modeStyles: Record<"PROTECT" | "FLOW" | "GROW", string> = {
    PROTECT: "bg-slate-100 border border-slate-300 text-slate-800",
    FLOW: "bg-blue-50 border border-blue-200 text-blue-900",
    GROW: "bg-purple-50 border border-purple-200 text-purple-900",
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold">The Shared Pulse Method</h1>

        {/* Monthly Essentials */}
        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6 space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Monthly Essentials (ME)</p>
                <p className="text-2xl font-semibold">${me.toFixed(2)}</p>
              </div>
              <Button onClick={() => setEditingME(!editingME)} variant="outline">
                {editingME ? "Cancel" : "Edit"}
              </Button>
            </div>

            {editingME && (
              <div className="grid grid-cols-2 gap-4">
                <InputField label="Housing" value={housing} setValue={setHousing} />
                <InputField label="Utilities" value={utilities} setValue={setUtilities} />
                <InputField label="Groceries" value={groceries} setValue={setGroceries} />
                <InputField label="Insurance" value={insurance} setValue={setInsurance} />
                <InputField label="Minimum Debt" value={debt} setValue={setDebt} />
                <InputField
                  label="Transportation"
                  value={transportation}
                  setValue={setTransportation}
                />
                <InputField label="Childcare" value={childcare} setValue={setChildcare} />
                <Button className="col-span-2" onClick={saveME}>
                  Save Monthly Essentials
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Weekly Pulse Check */}
        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6 space-y-6">
            <div>
              <h2 className="text-xl font-semibold">Weekly Pulse Check</h2>
              <p className="text-sm text-gray-500">A quick 20-minute alignment.</p>
            </div>

            <div className="border-t" />

            {/* Emotional Check-In */}
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-700">
                  Before we look at numbers — how are you feeling about money this week?
                </p>
                <p className="text-xs text-gray-500">1 = very stressed · 10 = very confident</p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <Slider10 label="Partner 1" value={partnerOneFeeling} setValue={setPartnerOneFeeling} />
                <Slider10 label="Partner 2" value={partnerTwoFeeling} setValue={setPartnerTwoFeeling} />
              </div>
            </div>

            <div className="border-t" />

            {/* Financial Inputs */}
            <div className="space-y-4">
              <p className="text-lg font-semibold text-gray-800">
                Let’s Check Our Pulse — Enter Your Numbers Below
              </p>

              <InputField label="Checking Balance (Today)" value={checking} setValue={setChecking} />
              <InputField label="Savings Account Balance" value={savings} setValue={setSavings} />
              <InputField label="Bills Due Next 14 Days" value={bills14} setValue={setBills14} />
              <InputField
                label="Extra Income Since Last Check"
                value={incomeSinceLast}
                setValue={setIncomeSinceLast}
              />

              <div>
                <InputField
                  label="Large Bills Outside Monthly Essentials (Next 30 Days)"
                  value={largeBill30}
                  setValue={setLargeBill30}
                  placeholder="Example: annual insurance, tuition, car repair, medical bill"
                />
                <p className="text-xs text-gray-500 mt-1">Leave blank if none.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results + Decisions */}
        <Card className="rounded-2xl shadow-lg">
          <CardContent className="p-6 space-y-6">
            <h2 className="text-xl font-semibold">Your Results</h2>

            <p>
              <strong>Cushion:</strong> ${cushion.toFixed(2)}
            </p>
            <p>
              <strong>Mode:</strong> {mode}
            </p>

            <div className={`p-4 rounded-xl ${modeStyles[mode]}`}>
              {mode === "PROTECT" && (
                <>
                  <p className="font-semibold">You are in PROTECT mode.</p>
                  <p className="text-sm">
                    Your cushion is below a comfortable level. Nothing is broken — this week is simply
                    about protecting stability.
                  </p>
                  <ul className="list-disc ml-6 text-sm mt-2 space-y-1">
                    <li>Pause optional spending for now.</li>
                    <li>Delay non-essential purchases.</li>
                    <li>Keep all income in Checking.</li>
                    <li>Focus on rebuilding cushion above 0.5× ME.</li>
                  </ul>
                </>
              )}

              {mode === "FLOW" && (
                <>
                  <p className="font-semibold">You are in FLOW mode.</p>
                  <p className="text-sm">
                    You’re operating from a stable position. Stay steady and keep building margin.
                  </p>
                  <p className="text-sm">
                    Move ${flowTransfer.toFixed(2)} to Savings (25% of new extra income).
                  </p>
                  <ul className="list-disc ml-6 text-sm mt-2 space-y-1">
                    <li>Live normally.</li>
                    <li>Build toward 1× ME.</li>
                    <li>Avoid large new risks.</li>
                  </ul>
                </>
              )}

              {mode === "GROW" && (
                <>
                  <p className="font-semibold">You are in GROW mode.</p>
                  <p className="text-sm">
                    You’re above your baseline. This is a season to expand intentionally.
                  </p>
                  {growExcess > 0 ? (
                    <p className="text-sm">
                      Deploy ${growExcess.toFixed(2)} this week. (Keep at least 110% of ME before deploying
                      excess.)
                    </p>
                  ) : (
                    <p className="text-sm">No transfer required this week. Remain intentional.</p>
                  )}
                  <ul className="list-disc ml-6 text-sm mt-2 space-y-1">
                    <li>Invest</li>
                    <li>Future Purchase Fund</li>
                    <li>Accelerate debt payments</li>
                  </ul>
                </>
              )}
            </div>

            {/* One Decision + Examples */}
            <div className="space-y-4">
              <div>
                <Label>One Money Decision This Week</Label>
                <Input
                  value={oneDecision}
                  onChange={(e) => setOneDecision(e.target.value)}
                  placeholder="Enter your one decision..."
                />
              </div>

              <div className="text-sm text-gray-600">
                <p className="font-medium">Example decisions based on your Mode:</p>

                {mode === "PROTECT" && (
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li>Pause one discretionary expense this week.</li>
                    <li>Delay a planned purchase.</li>
                    <li>Review upcoming bills for timing adjustments.</li>
                    <li>Hold all extra income in checking.</li>
                  </ul>
                )}

                {mode === "FLOW" && (
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li>Transfer 25% of extra income to Savings.</li>
                    <li>Continue building toward 1× ME.</li>
                    <li>Avoid adding new recurring expenses.</li>
                    <li>Make one small improvement to strengthen stability.</li>
                  </ul>
                )}

                {mode === "GROW" && (
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li>Make an extra debt payment.</li>
                    <li>Invest excess above 110% ME.</li>
                    <li>Add to a future purchase fund.</li>
                    <li>Plan a larger upgrade intentionally (not impulsively).</li>
                  </ul>
                )}
              </div>
            </div>

            {/* Reflection Section */}
            <div className="space-y-4 pt-4 border-t">
              <div>
                <Label>What’s one money win from this week?</Label>
                <Input
                  value={moneyWin}
                  onChange={(e) => setMoneyWin(e.target.value)}
                  placeholder="Example: stayed on plan, avoided impulse buy, paid extra debt"
                />
              </div>

              <div>
                <Label>Is there anything we need to plan for?</Label>
                <Input
                  value={planAhead}
                  onChange={(e) => setPlanAhead(e.target.value)}
                  placeholder="Upcoming expense, travel, seasonal cost, etc."
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Slider10({
  label,
  value,
  setValue,
}: {
  label: string;
  value: string;
  setValue: (v: string) => void;
}) {
  const display = Number(value) || 5;
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label>{label}</Label>
        <span className="text-sm text-gray-600">{display}</span>
      </div>
      <input
        type="range"
        min="1"
        max="10"
        step="1"
        value={display}
        onChange={(e) => setValue(e.target.value)}
        className="w-full"
      />
    </div>
  );
}

function InputField({
  label,
  value,
  setValue,
  placeholder = "",
}: {
  label: string;
  value: string;
  setValue: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="space-y-1">
      <Label>{label}</Label>
      <Input
        type="number"
        value={value}
        placeholder={placeholder}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  );
}

export default function Page() {
  return <SharedPulseMethodApp />;
}