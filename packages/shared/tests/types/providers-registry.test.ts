import { describe, expect, it } from "vitest";
import { OPENAI_CODEX_PROVIDER } from "@repo/shared";

describe("provider registry", () => {
  it("exposes GPT-6.3 Astra and GPT-5.6 models with Sol as the default", () => {
    expect(OPENAI_CODEX_PROVIDER.defaultModel).toBe("gpt-5.6-sol");
    expect(OPENAI_CODEX_PROVIDER.models.slice(0, 4)).toEqual([
      { id: "gpt-6.3-astra", displayName: "6.3 Astra", isDefault: false },
      { id: "gpt-5.6-sol", displayName: "5.6 Sol", isDefault: true },
      { id: "gpt-5.6-terra", displayName: "5.6 Terra", isDefault: false },
      { id: "gpt-5.6-luna", displayName: "5.6 Luna", isDefault: false },
    ]);
    expect(OPENAI_CODEX_PROVIDER.models.map((model) => model.id)).not.toContain("gpt-5.3-codex");
    expect(OPENAI_CODEX_PROVIDER.models.map((model) => model.id)).not.toContain("gpt-5.2");
    expect(OPENAI_CODEX_PROVIDER.models.filter((model) => model.isDefault)).toHaveLength(1);
    expect(OPENAI_CODEX_PROVIDER.models.map((model) => model.id)).not.toContain("gpt-5.3-codex");
    expect(OPENAI_CODEX_PROVIDER.models.map((model) => model.id)).not.toContain("gpt-5.2");
  });
});
