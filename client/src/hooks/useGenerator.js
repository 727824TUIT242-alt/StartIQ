import { useState, useCallback } from "react";
import { ideasApi } from "@/api/ideasApi";

const STAGES = [
  { id: "idea",     label: "Generating startup concept...",    duration: 3000 },
  { id: "market",   label: "Researching market & competitors...", duration: 4000 },
  { id: "finance",  label: "Modelling revenue & unit economics...", duration: 4000 },
  { id: "branding", label: "Crafting brand identity...",       duration: 3000 },
  { id: "mvp",      label: "Planning MVP & tech stack...",     duration: 3000 },
];

export const useGenerator = () => {
  const [status,  setStatus]  = useState("idle");   // idle | loading | success | error
  const [stage,   setStage]   = useState(0);         // index into STAGES
  const [result,  setResult]  = useState(null);
  const [error,   setError]   = useState(null);

  const generate = useCallback(async (formData) => {
    setStatus("loading");
    setStage(0);
    setResult(null);
    setError(null);

    // Simulate per-agent progress while the real request runs
    let stageIndex = 0;
    const advance = () => {
      stageIndex++;
      if (stageIndex < STAGES.length) {
        setStage(stageIndex);
        setTimeout(advance, STAGES[stageIndex].duration);
      }
    };
    setTimeout(advance, STAGES[0].duration);

    try {
      const res = await ideasApi.generate(formData);
      setResult(res.data);
      setStatus("success");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setStatus("error");
    }
  }, []);

  const reset = useCallback(() => {
    setStatus("idle");
    setStage(0);
    setResult(null);
    setError(null);
  }, []);

  return {
    status,
    stage,
    stages: STAGES,
    result,
    error,
    generate,
    reset,
    isLoading: status === "loading",
    isSuccess: status === "success",
  };
};
