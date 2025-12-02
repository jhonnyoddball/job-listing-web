import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import { formatDistanceToNow } from "date-fns";
import { Card, CardBody, CardHeader, CardFooter } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { Divider } from "@heroui/divider";
import { Button } from "@heroui/button";
import { Link } from "@heroui/link";
import { title, subtitle } from "@/components/primitives";
import ApplyButton from "./ApplyButton";

export default async function JobDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const job = await prisma.job.findUnique({
    where: { id: id },
    include: { postedBy: true },
  });

  if (!job) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto">
      <div className="flex items-center gap-2">
        <Link href="/jobs">
          <Button color="default" startContent={<span>←</span>} variant="light">
            Back to Jobs
          </Button>
        </Link>
      </div>

      <Card className="w-full">
        <CardHeader className="flex flex-col gap-4 px-8 pt-8 pb-6">
          <div className="flex flex-col gap-3 w-full">
            <h1 className={title({ size: "md" })}>{job.title}</h1>
            <p className={subtitle({ class: "text-default-600" })}>
              {job.company}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Chip color="primary" size="lg" variant="flat">
              {job.type}
            </Chip>
            <Chip color="default" size="lg" variant="flat">
              📍 {job.location}
            </Chip>
            {job.salary && (
              <Chip color="success" size="lg" variant="flat">
                💰 {job.salary}
              </Chip>
            )}
          </div>

          <div className="flex items-center gap-2 text-small text-default-500">
            <span>Posted by {job.postedBy.name}</span>
            <span>•</span>
            <span>
              {formatDistanceToNow(new Date(job.postedAt), { addSuffix: true })}
            </span>
          </div>
        </CardHeader>

        <Divider />

        <CardBody className="px-8 py-6">
          <div className="flex flex-col gap-4">
            <h2 className={subtitle()}>Job Description</h2>
            <div className="text-default-700 whitespace-pre-wrap leading-relaxed">
              {job.description}
            </div>
          </div>
        </CardBody>

        <Divider />

        <CardFooter className="px-8 py-6">
          <ApplyButton jobId={job.id} />
        </CardFooter>
      </Card>
    </div>
  );
}
