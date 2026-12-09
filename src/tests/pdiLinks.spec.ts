import { expect } from "chai";
import { buildPdiPageUrl } from "../utils/pdiLinks";

describe("buildPdiPageUrl", () => {
  const previous = process.env.PDI_ENDPOINT;

  after(() => {
    process.env.PDI_ENDPOINT = previous;
  });

  it("builds the link from the root when PDI_ENDPOINT targets the iframe page", () => {
    process.env.PDI_ENDPOINT = "https://pdi.example.com/auth";

    expect(buildPdiPageUrl("validate-guardianship", "abc123")).to.equal(
      "https://pdi.example.com/validate-guardianship?token=abc123"
    );
    expect(buildPdiPageUrl("claim-account", "abc123")).to.equal(
      "https://pdi.example.com/claim-account?token=abc123"
    );
  });

  it("gives the same link with a bare origin, a trailing slash or a port", () => {
    process.env.PDI_ENDPOINT = "https://pdi.example.com";
    expect(buildPdiPageUrl("claim-account", "t")).to.equal(
      "https://pdi.example.com/claim-account?token=t"
    );

    process.env.PDI_ENDPOINT = "https://pdi.example.com/";
    expect(buildPdiPageUrl("claim-account", "t")).to.equal(
      "https://pdi.example.com/claim-account?token=t"
    );

    process.env.PDI_ENDPOINT = "http://localhost:5174/auth";
    expect(buildPdiPageUrl("validate-guardianship", "t")).to.equal(
      "http://localhost:5174/validate-guardianship?token=t"
    );
  });
});
