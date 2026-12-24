import assert from "node:assert";
import {normalizeConfig} from "../src/config.js";
import {getDuckDBManifest} from "../src/duckdb.js";
import {mockDuckDB} from "./mocks/duckdb.js";

describe("getDuckDBManifest(config, {root})", () => {
  mockDuckDB();
  const root = "test/input/build/duckdb";
  it("self-hosts core extensions", async () => {
    const {duckdb} = normalizeConfig({}, root);
    const {extensions} = await getDuckDBManifest(duckdb, {root});
    assert.deepStrictEqual(extensions.json, {
      install: true,
      load: false,
      eh: "../../_duckdb/extensions.duckdb.org"
    });
  });
  it("installs community extensions using the community keyword", async () => {
    const {duckdb} = normalizeConfig({duckdb: {extensions: ["h3"]}}, root);
    const {extensions} = await getDuckDBManifest(duckdb, {root});
    assert.deepStrictEqual(extensions.h3, {install: true, load: true, eh: "community"});
  });
});
