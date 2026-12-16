export type ApproachStep = {
  number: string;
  title: string;
  body: string;
};

export const approachSteps: readonly ApproachStep[] = [
  {
    number: "01",
    title: "Discovery",
    body: "We start with the work itself: who does it, where it slows down, and what a useful result would change. The aim is a shared definition of the problem before solution details take over.",
  },
  {
    number: "02",
    title: "Design",
    body: "We shape the workflow, the information it depends on, and the interface around the people who will use it. Design here is a decision about scope as much as about screens.",
  },
  {
    number: "03",
    title: "Development",
    body: "We build in small increments and keep the software understandable. The goal is a system the business can operate, not a pile of features waiting for a later explanation.",
  },
  {
    number: "04",
    title: "Delivery",
    body: "We release what was agreed, document how to run it, and make the handoff explicit. Any support after delivery is scoped with the engagement rather than assumed.",
  },
];
