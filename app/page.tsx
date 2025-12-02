import prisma from "@/lib/prisma";
import { Card, CardBody, CardHeader, CardFooter } from "@heroui/card";
import { Button } from "@heroui/button";
import { Link } from "@heroui/link";
import { Chip } from "@heroui/chip";
import { title, subtitle } from "@/components/primitives";

export default async function Home() {
  const recentJobs = await prisma.job.findMany({
    take: 3,
    orderBy: {
      postedAt: "desc",
    },
    include: {
      postedBy: {
        select: {
          name: true,
        },
      },
    },
  });

  return (
    <div className="flex flex-col gap-16 w-full">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 px-6">
        <div className="flex flex-col gap-6 max-w-3xl">
          <h1 className={title({ size: "lg", class: "text-center" })}>
            Find Your Dream Job
          </h1>
          <p className={subtitle({ class: "text-center text-default-500" })}>
            Discover thousands of job opportunities with top companies worldwide
          </p>
          <div className="flex justify-center gap-4 mt-4">
            <Link href="/jobs">
              <Button className="font-semibold" color="primary" size="lg">
                Browse Jobs
              </Button>
            </Link>
            <Link href="/jobs/post">
              <Button color="default" size="lg" variant="bordered">
                Post a Job
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Jobs Section */}
      <section className="flex flex-col gap-6">
        <div className="flex justify-between items-center">
          <h2 className={subtitle({ class: "text-2xl" })}>
            Recent Opportunities
          </h2>
          <Link href="/jobs">
            <Button color="primary" endContent={<span>→</span>} variant="light">
              View All Jobs
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {recentJobs.map((job) => (
            <Card key={job.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-col gap-2 px-6 pt-6 pb-4">
                <h3 className="text-xl font-semibold">{job.title}</h3>
                <p className="text-default-600 font-medium">{job.company}</p>
                <div className="flex gap-2 flex-wrap mt-2">
                  <Chip color="primary" size="sm" variant="flat">
                    {job.type}
                  </Chip>
                  <Chip color="default" size="sm" variant="flat">
                    📍 {job.location}
                  </Chip>
                </div>
              </CardHeader>
              <CardBody className="px-6 py-4">
                <p className="text-default-700 line-clamp-3">
                  {job.description}
                </p>
              </CardBody>
              <CardFooter className="px-6 py-4">
                <Link className="w-full" href={`/jobs/${job.id}`}>
                  <Button className="w-full" color="primary" variant="flat">
                    View Details
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
