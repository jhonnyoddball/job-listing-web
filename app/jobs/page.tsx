import { Card, CardBody, CardHeader, CardFooter } from "@heroui/card";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import { Divider } from "@heroui/divider";
import { Link } from "@heroui/link";
import { title, subtitle } from "@/components/primitives";
import JobTypeFilter from "./job-type-filter";
import prisma from "@/lib/prisma";

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const { q, type, location } = await searchParams;

  const query = q as string | undefined;
  const jobs = await prisma.job.findMany({
    where: {
      AND: [
        q
          ? {
              OR: [
                { title: { contains: query, mode: "insensitive" } },
                { company: { contains: query, mode: "insensitive" } },
                { description: { contains: query, mode: "insensitive" } },
              ],
            }
          : {},
        type ? { type: type } : {},
        location
          ? { location: { contains: location, mode: "insensitive" } }
          : {},
      ],
    },
    orderBy: { postedAt: "desc" },
    include: { postedBy: true },
  });

  return (
    <div className="flex flex-col gap-8 w-full">
      <Card className="w-full">
        <CardHeader className="flex flex-col gap-2 px-6 pb-2 pt-6">
          <h1 className={title({ size: "sm" })}>Find Your Next Opportunity</h1>
          <p className="text-small text-default-500">
            Search through thousands of job listings
          </p>
        </CardHeader>
        <CardBody className="px-6 py-4">
          <form className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                classNames={{
                  input: "text-small",
                }}
                defaultValue={q}
                label="Search"
                name="q"
                placeholder="Job title, keywords..."
                variant="bordered"
              />
              <JobTypeFilter defaultValue={type} />
              <Input
                classNames={{
                  input: "text-small",
                }}
                defaultValue={location}
                label="Location"
                name="location"
                placeholder="City, state, or remote"
                variant="bordered"
              />
            </div>
            <Button color="primary" size="lg" type="submit">
              Search Jobs
            </Button>
          </form>
        </CardBody>
      </Card>

      <div className="flex flex-col gap-6">
        {jobs.map((job) => (
          <Card
            key={job.id}
            className="w-full hover:shadow-lg transition-shadow"
          >
            <CardHeader className="flex flex-col gap-2 px-6 pt-6 pb-2">
              <div className="flex justify-between items-start w-full">
                <div className="flex flex-col gap-1">
                  <h2 className={subtitle()}>{job.title}</h2>
                  <p className="text-default-600 font-medium">{job.company}</p>
                </div>
                {job.salary && (
                  <Chip color="success" size="lg" variant="flat">
                    {job.salary}
                  </Chip>
                )}
              </div>
              <div className="flex gap-2 flex-wrap">
                <Chip color="primary" size="sm" variant="flat">
                  {job.type}
                </Chip>
                <Chip color="default" size="sm" variant="flat">
                  📍 {job.location}
                </Chip>
              </div>
            </CardHeader>
            <Divider />
            <CardBody className="px-6 py-4">
              <p className="text-default-700 line-clamp-2">{job.description}</p>
            </CardBody>
            <Divider />
            <CardFooter className="px-6 py-4 flex justify-between items-center">
              <p className="text-small text-default-500">
                Posted by {job.postedBy.name}
              </p>
              <Link href={`/jobs/${job.id}`}>
                <Button color="primary" variant="flat">
                  View Details
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
