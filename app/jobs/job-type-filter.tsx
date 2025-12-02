"use client";

import { Select, SelectItem } from "@heroui/select";

const jobTypes = [
  { key: "all", label: "All Types" },
  { key: "full-time", label: "Full-time" },
  { key: "part-time", label: "Part-time" },
  { key: "contract", label: "Contract" },
  { key: "internship", label: "Internship" },
];

export default function JobTypeFilter({
  defaultValue,
}: {
  defaultValue?: string;
}) {
  return (
    <Select
      defaultSelectedKeys={defaultValue ? [defaultValue] : []}
      items={jobTypes}
      label="Job Type"
      name="type"
      placeholder="Select type"
      variant="bordered"
    >
      {(type) => <SelectItem key={type.key}>{type.label}</SelectItem>}
    </Select>
  );
}
