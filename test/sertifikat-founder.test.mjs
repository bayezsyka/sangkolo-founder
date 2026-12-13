import assert from "node:assert/strict";
import { test } from "node:test";
import {
  bacaSertifikasi,
  formatBulanSertifikat,
} from "../src/lib/sertifikat-founder.ts";

const sertifikat = {
  id: 1,
  name: "Fixture Certificate",
  issuer: "Fixture Issuer",
  issued_month: "2026-01",
  expires_month: "2027-02",
  credential_url: "https://example.test/certificate",
  skills: ["Fixture Skill"],
};

test("missing and empty certification fields yield no certifications", () => {
  assert.deepEqual(bacaSertifikasi(undefined), []);
  assert.deepEqual(bacaSertifikasi([]), []);
});

test("certifications retain API order and only public fields", () => {
  const kedua = { ...sertifikat, id: 2, expires_month: null, skills: [] };
  assert.deepEqual(
    bacaSertifikasi([
      { ...kedua, credential_id: "PRIVATE", pdf: "PRIVATE" },
      sertifikat,
      { ...sertifikat, issued_month: "2026-13" },
    ]),
    [kedua, sertifikat],
  );
});

test("unsafe credential URLs are discarded without hiding the certification", () => {
  for (const credential_url of [
    null,
    "javascript:alert(1)",
    "//example.test",
    "https://user:pass@example.test",
    "https:/example.test",
    "https://exa\nmple.test",
  ]) {
    assert.equal(
      bacaSertifikasi([{ ...sertifikat, credential_url }])[0].credential_url,
      null,
    );
  }
  assert.equal(formatBulanSertifikat("2026-01", "id-ID"), "Januari 2026");
});
