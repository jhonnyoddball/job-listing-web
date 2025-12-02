"use client";

import { Select, SelectItem } from "@heroui/select";

const jobTypes = [
  { key: "full-time", label: "Full-time" },
  { key: "part-time", label: "Part-time" },
  { key: "contract", label: "Contract" },
  { key: "internship", label: "Internship" },
];

export default function JobTypeSelect() {
  return (
    <Select
      isRequired
      items={jobTypes}
      label="Job Type"
      name="type"
      placeholder="Select a job type"
      variant="bordered"
    >
      {(item) => <SelectItem key={item.key}>{item.label}</SelectItem>}
    </Select>
  );
}
