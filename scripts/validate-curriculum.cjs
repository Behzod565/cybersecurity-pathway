/* eslint-disable @typescript-eslint/no-require-imports */
const ts = require("typescript");

require.extensions[".ts"] = (compiledModule, filename) => {
  const fs = require("fs");
  const source = fs.readFileSync(filename, "utf8");

  const output = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  });

  compiledModule._compile(output.outputText, filename);
};

const { foundationStages } = require("../src/data/curriculum/stages-01-02.ts");
const { programmingStage } = require("../src/data/curriculum/stages-03.ts");
const { cybersecurityFundamentalsStage } = require("../src/data/curriculum/stages-04.ts");
const { operatingSystemsSecurityStage } = require("../src/data/curriculum/stages-05.ts");
const {
  networkSecurityStage,
  webApplicationSecurityStage,
  securityOperationsStage,
  securityAssessmentCapstoneStage,
} = require("../src/data/curriculum/stages-06-09.ts");

const stages = [
  ...foundationStages,
  programmingStage,
  cybersecurityFundamentalsStage,
  operatingSystemsSecurityStage,
  networkSecurityStage,
  webApplicationSecurityStage,
  securityOperationsStage,
  securityAssessmentCapstoneStage,
];


const { stage01Resources } = require("../src/data/resources/stage-01.ts");
const { stage02Resources } = require("../src/data/resources/stage-02.ts");
const { stage03Resources } = require("../src/data/resources/stage-03.ts");
const { stage04Resources } = require("../src/data/resources/stage-04.ts");
const { stage05Resources } = require("../src/data/resources/stage-05.ts");
const {
  stage06Resources,
  stage07Resources,
  stage08Resources,
  stage09Resources,
} = require("../src/data/resources/stage-06-09.ts");

const resourceCollections = [
  stage01Resources,
  stage02Resources,
  stage03Resources,
  stage04Resources,
  stage05Resources,
  stage06Resources,
  stage07Resources,
  stage08Resources,
  stage09Resources,
];

const errors = [];
const warnings = [];
const topics = [];
const topicMap = new Map();
const stageOrder = new Map();

function error(message) {
  errors.push(message);
}

function warning(message) {
  warnings.push(message);
}

// Collect topics and detect duplicate IDs.
for (const stage of stages) {
  for (const curriculumModule of stage.modules ?? []) {
    for (const topic of curriculumModule.topics ?? []) {
      if (topicMap.has(topic.id)) {
        error(`Duplicate topic ID: "${topic.id}"`);
      } else {
        topicMap.set(topic.id, topic);
        stageOrder.set(topic.id, topics.length);
      }

      topics.push(topic);
    }
  }
}

// Validate topic structure and prerequisites.
for (const topic of topics) {
  if (!topic.id) error("A topic is missing its ID.");
  if (!topic.title) error(`"${topic.id}" is missing a title.`);
  if (!topic.description) error(`"${topic.id}" is missing a description.`);

  for (const field of ["objectives", "exercises", "completionCriteria"]) {
    if (!Array.isArray(topic[field]) || topic[field].length === 0) {
      error(`"${topic.id}" has missing or empty ${field}.`);
    }
  }

  if (!Array.isArray(topic.prerequisites)) {
    error(`"${topic.id}" has an invalid prerequisites field.`);
    continue;
  }

  const seenPrerequisites = new Set();

  for (const prerequisite of topic.prerequisites) {
    if (seenPrerequisites.has(prerequisite)) {
      error(`"${topic.id}" lists "${prerequisite}" more than once.`);
    }
    seenPrerequisites.add(prerequisite);

    if (prerequisite === topic.id) {
      error(`"${topic.id}" depends on itself.`);
      continue;
    }

    if (!topicMap.has(prerequisite)) {
      error(`"${topic.id}" references nonexistent prerequisite "${prerequisite}".`);
      continue;
    }

    if (stageOrder.get(prerequisite) >= stageOrder.get(topic.id)) {
      warning(
        `"${topic.id}" appears before its prerequisite "${prerequisite}" in curriculum order.`
      );
    }
  }
}

// Detect circular prerequisite dependencies.
const visited = new Set();
const active = new Set();

function visit(id, path = []) {
  if (active.has(id)) {
    const cycleStart = path.indexOf(id);
    const cycle = [...path.slice(cycleStart), id];
    error(`Circular dependency: ${cycle.join(" -> ")}`);
    return;
  }

  if (visited.has(id)) return;

  active.add(id);
  const topic = topicMap.get(id);

  for (const prerequisite of topic?.prerequisites ?? []) {
    if (topicMap.has(prerequisite)) {
      visit(prerequisite, [...path, id]);
    }
  }

  active.delete(id);
  visited.add(id);
}

for (const id of topicMap.keys()) {
  visit(id);
}


// Validate learning resources across all nine stages.
const resourceIds = new Map();
const resourceTopicIds = new Set();
let resourceCount = 0;
let topicsWithResources = 0;
let topicsWithoutResources = 0;
let topicsWithOneResource = 0;

const validResourceTypes = new Set([
  "Course",
  "Documentation",
  "Video",
  "Interactive Lab",
  "Practice",
  "Book",
]);

const validResourceAccess = new Set(["Free", "Free Tier"]);

for (const collection of resourceCollections) {
  for (const [topicId, resources] of Object.entries(collection)) {
    resourceTopicIds.add(topicId);

    if (!topicMap.has(topicId)) {
      error(`Resources reference nonexistent topic "${topicId}".`);
      continue;
    }

    if (!Array.isArray(resources)) {
      error(`Resources for "${topicId}" must be an array.`);
      continue;
    }

    if (resources.length === 0) {
      topicsWithoutResources++;
      error(`"${topicId}" has no learning resources.`);
      continue;
    }

    topicsWithResources++;

    if (resources.length === 1) {
      topicsWithOneResource++;
      warning(`"${topicId}" has only one learning resource.`);
    }

    for (const resource of resources) {
      resourceCount++;

      if (!resource || typeof resource !== "object") {
        error(`"${topicId}" contains an invalid resource entry.`);
        continue;
      }

      const requiredFields = [
        "id",
        "title",
        "provider",
        "url",
        "type",
        "access",
        "description",
        "estimatedMinutes",
        "requiresAccount",
        "language",
      ];

      for (const field of requiredFields) {
        if (resource[field] === undefined || resource[field] === null || resource[field] === "") {
          error(`A resource under "${topicId}" is missing "${field}".`);
        }
      }

      if (typeof resource.id === "string" && resource.id.trim()) {
        if (resourceIds.has(resource.id)) {
          error(
            `Duplicate resource ID "${resource.id}" in "${topicId}" and "${resourceIds.get(resource.id)}".`
          );
        } else {
          resourceIds.set(resource.id, topicId);
        }
      }

      if (typeof resource.url === "string") {
        try {
          const parsedUrl = new URL(resource.url);

          if (!["http:", "https:"].includes(parsedUrl.protocol)) {
            error(`"${resource.id}" uses an unsupported URL protocol.`);
          }
        } catch {
          error(`"${resource.id}" has an invalid URL: "${resource.url}".`);
        }
      }

      if (resource.type && !validResourceTypes.has(resource.type)) {
        error(`"${resource.id}" has an invalid resource type "${resource.type}".`);
      }

      if (resource.access && !validResourceAccess.has(resource.access)) {
        error(`"${resource.id}" has an invalid access value "${resource.access}".`);
      }

      if (
        resource.estimatedMinutes !== undefined &&
        (!Number.isFinite(resource.estimatedMinutes) || resource.estimatedMinutes <= 0)
      ) {
        error(`"${resource.id}" has an invalid estimatedMinutes value.`);
      }

      if (
        resource.requiresAccount !== undefined &&
        typeof resource.requiresAccount !== "boolean"
      ) {
        error(`"${resource.id}" must use a boolean requiresAccount value.`);
      }
    }
  }
}

// Identify curriculum topics that have no resource mapping.
for (const topicId of topicMap.keys()) {
  if (!resourceTopicIds.has(topicId)) {
    topicsWithoutResources++;
    error(`"${topicId}" has no resource collection.`);
  }
}

// Report.
console.log("\n=== CURRICULUM VALIDATION ===");
console.log(`Stages checked: ${stages.length}`);
console.log(`Topics checked: ${topics.length}`);
console.log(`Unique topic IDs: ${topicMap.size}`);

console.log(`Resource collections checked: ${resourceCollections.length}`);
console.log(`Topics with resources: ${topicsWithResources}`);
console.log(`Topics with one resource: ${topicsWithOneResource}`);
console.log(`Topics without resources: ${topicsWithoutResources}`);
console.log(`Resources checked: ${resourceCount}`);
console.log(`Unique resource IDs: ${resourceIds.size}`);

if (warnings.length) {
  console.log(`\nWarnings (${warnings.length}):`);
  warnings.forEach((item) => console.log(`  ⚠ ${item}`));
}

if (errors.length) {
  console.log(`\nErrors (${errors.length}):`);
  errors.forEach((item) => console.log(`  ✗ ${item}`));
  console.log("\nValidation FAILED.");
  process.exitCode = 1;
} else {
  console.log("\nNo structural errors found.");
  console.log("Validation PASSED.");
}
