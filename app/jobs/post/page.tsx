"use client";

import { title } from "@/components/primitives";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/button";
import JobTypeSelect from "./job-type-select";
import { FormEvent } from "react";

export default function PostJobPage() {
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get("title") as string,
      company: formData.get("company") as string,
      location: formData.get("location") as string,
      type: formData.get("type") as string,
      description: formData.get("description") as string,
      salary: formData.get("salary") as string,
    };

    try {
      await fetch("/api/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      window.location.href = "/jobs";
    } catch (error) {
      return new Error(`Failed to post job. ${error}`);
    }
  };

  return (
    <div className="flex flex-col w-full">
      <Card className="w-full">
        <CardHeader className="flex flex-col gap-1 px-6 pb-2 pt-6">
          <h1 className={title({ size: "md" })}>Post a Job</h1>
          <p className="text-small text-default-500">
            Fill out the form below to post a new job listing
          </p>
        </CardHeader>
        <CardBody className="px-6 py-4">
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <Input
              isRequired
              label="Job Title"
              name="title"
              placeholder="e.g., Senior Software Engineer"
              variant="bordered"
            />

            <Input
              isRequired
              label="Company"
              name="company"
              placeholder="e.g., Acme Inc."
              variant="bordered"
            />

            <Input
              isRequired
              label="Location"
              name="location"
              placeholder="e.g., San Francisco, CA"
              variant="bordered"
            />

            <JobTypeSelect />

            <Textarea
              isRequired
              label="Job Description"
              minRows={6}
              name="description"
              placeholder="Describe the role, responsibilities, and requirements..."
              variant="bordered"
            />

            <Input
              label="Salary (Optional)"
              name="salary"
              placeholder="e.g., $120,000 - $150,000"
              variant="bordered"
            />

            <Button className="mt-2" color="primary" size="lg" type="submit">
              Post Job
            </Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
