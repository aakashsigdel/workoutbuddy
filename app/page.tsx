"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { workouts, type Workout } from "@/lib/workouts";

type Log = {
  id: string;
  workout: string;
  exercise: string;
  set_number: number;
  reps: number;
  weight: number;
};

type ExerciseGroup = Record<string, Log[]>;
type ExerciseData = Record<string, { weight: number; reps: number }[]>;

export default function Page() {
  const [type, setType] = useState<"A" | "B">("A");

  const [last, setLast] = useState<ExerciseGroup>({});
  const [current, setCurrent] = useState<ExerciseData>({});

  function getSuggested(ex: Workout, logs: Log[]) {
    if (!logs?.length) return 20;

    const lastWeight = logs[0].weight;

    const success = logs.every((l) => l.reps >= ex.targetReps);

    return success ? lastWeight + ex.increment : lastWeight;
  }

  function prefill(grouped: ExerciseGroup) {
    const data: Record<string, { weight: number; reps: number }[]> = {};

    workouts[type].forEach((ex) => {
      const weight = getSuggested(
        ex,

        grouped[ex.name],
      );

      data[ex.name] = Array.from({
        length: ex.sets,
      }).map(() => ({
        weight,

        reps: ex.targetReps,
      }));
    });

    setCurrent(data);
  }

  async function load() {
    const exercises = workouts[type].map((e) => e.name);

    const { data } = await supabase
      .from("logs")
      .select("*")
      .eq("workout", type)
      .in("exercise", exercises)
      .order("created_at", { ascending: false });

    const grouped: ExerciseGroup = {};

    data?.forEach((log) => {
      if (!grouped[log.exercise]) {
        grouped[log.exercise] = [];
      }

      if (grouped[log.exercise].length < 10) {
        grouped[log.exercise].push(log);
      }
    });

    setLast(grouped);

    prefill(grouped);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [type]);

  function update(
    ex: string,
    i: number,
    field: "weight" | "reps",
    value: number,
  ) {
    const copy = { ...current };
    copy[ex][i][field] = value;
    setCurrent(copy);
  }

  async function save() {
    const inserts: Omit<Log, "id">[] = [];
    Object.entries(current).forEach(([exercise, sets]) => {
      sets.forEach((set, i) => {
        inserts.push({
          workout: type,
          exercise,
          set_number: i + 1,
          weight: set.weight,
          reps: set.reps,
        });
      });
    });

    await supabase.from("logs").insert(inserts);

    alert("saved");
    load();
  }

  return (
    <main className="p-4 max-w-md mx-auto">
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setType("A")}
          className={`flex-1 p-3 text-white

${type == "A" ? "bg-black" : "bg-gray-400"}`}
        >
          Workout A
        </button>

        <button
          onClick={() => setType("B")}
          className={`flex-1 p-3 text-white

${type == "B" ? "bg-black" : "bg-gray-400"}`}
        >
          Workout B
        </button>
      </div>

      {workouts[type].map((ex) => (
        <div key={ex.name} className="mb-6 border p-3">
          <div className="font-bold">{ex.name}</div>

          <div className="text-sm text-gray-500">
            Last:
            {last[ex.name]?.map((l) => `${l.weight}×${l.reps}`).join(", ")}
          </div>

          {current[ex.name]?.map((set, i) => (
            <div key={i} className="flex gap-2 mt-2">
              <input
                value={set.weight}
                className="border p-2 w-1/2"
                onChange={(e) =>
                  update(
                    ex.name,

                    i,

                    "weight",

                    Number(e.target.value),
                  )
                }
              />

              <input
                value={set.reps}
                className="border p-2 w-1/2"
                onChange={(e) =>
                  update(
                    ex.name,

                    i,

                    "reps",

                    Number(e.target.value),
                  )
                }
              />
            </div>
          ))}
        </div>
      ))}

      <button onClick={save} className="w-full bg-green-600 text-white p-4">
        Save Workout
      </button>
    </main>
  );
}
