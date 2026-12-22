import { describe, expect, it } from "vitest";
import { OPENAI_CODEX_PROVIDER } from "@repo/shared";

describe("provider registry", () => {
  it("exposes only the current GPT-6 models with Sol as the default", () => {
    expect(OPENAI_CODEX_PROVIDER.defaultModel).toBe("gpt-6.2-sol");
    expect(OPENAI_CODEX_PROVIDER.models).toEqual([
      { id: "gpt-6.3-astra", displayName: "6.3 Astra", isDefault: false },
      { id: "gpt-6.2-sol", displayName: "6.2 Sol", isDefault: true },
      { id: "gpt-6.1-terra", displayName: "6.1 Terra", isDefault: false },
      { id: "gpt-6-luna", displayName: "6 Luna", isDefault: false },
    ]);
    expect(OPENAI_CODEX_PROVIDER.models.filter((model) => model.isDefault)).toHaveLength(1);
  });
});
