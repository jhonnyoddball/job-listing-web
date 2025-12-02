import { auth } from "@/auth";
import { formatDistanceToNow } from "date-fns";
import { redirect } from "next/navigation";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Button } from "@heroui/button";
import { Link } from "@heroui/link";
import { Chip } from "@heroui/chip";
import { Divider } from "@heroui/divider";
import { title, subtitle } from "@/components/primitives";
import prisma from "@/lib/prisma";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  const [applications, postedJobs] = await Promise.all([
    // Applications query
    prisma.application.findMany({
      where: {
        userId: session.user.id,
      },
      include: {
        job: {
          include: {
            postedBy: true,
          },
        },
      },
      orderBy: {
        appliedAt: "desc",
      },
    }),
    // Jobs query
    prisma.job.findMany({
      where: {
        postedById: session.user.id,
      },
      include: {
        _count: {
          select: {
            applications: true,
          },
        },
      },
      orderBy: {
        postedAt: "desc",
      },
    }),
  ]);

  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="flex flex-col gap-2">
        <h1 className={title({ size: "lg" })}>Dashboard</h1>
        <p className="text-default-500">
          Manage your job postings and track your applications
        </p>
      </div>

      <div className="grid gap-8 grid-cols-1 lg:grid-cols-2">
        {/* Posted Jobs Section */}
        <Card className="w-full">
          <CardHeader className="flex justify-between items-center px-6 pt-6 pb-4">
            <h2 className={subtitle()}>Posted Jobs</h2>
            <Link href="/jobs/post">
              <Button color="primary" size="sm" variant="flat">
                Post New Job
              </Button>
            </Link>
          </CardHeader>
          <Divider />
          <CardBody className="px-6 py-4">
            {postedJobs.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-default-400 mb-4">
                  You haven&apos;t posted any jobs yet.
                </p>
                <Link href="/jobs/post">
                  <Button color="primary" variant="bordered">
                    Post Your First Job
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {postedJobs.map((job) => (
                  <Card key={job.id} className="border-small" shadow="none">
                    <CardBody className="p-4">
                      <div className="flex flex-col gap-3">
                        <div className="flex justify-between items-start">
                          <div className="flex flex-col gap-1">
                            <h3 className="text-lg font-semibold">
                              {job.title}
                            </h3>
                            <p className="text-default-600 text-small">
                              {job.company}
                            </p>
                          </div>
                          <Chip color="primary" size="sm" variant="flat">
                            {job._count.applications} applications
                          </Chip>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <Chip color="default" size="sm" variant="flat">
                            {job.location}
                          </Chip>
                          <Chip color="default" size="sm" variant="flat">
                            {job.type}
                          </Chip>
                          <Chip color="default" size="sm" variant="flat">
                            {formatDistanceToNow(new Date(job.postedAt), {
                              addSuffix: true,
                            })}
                          </Chip>
                        </div>
                        <div className="flex justify-end pt-2">
                          <Link href={`/jobs/${job.id}`}>
                            <Button color="primary" size="sm" variant="light">
                              View Job
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </CardBody>
                  </Card>
                ))}
              </div>
            )}
          </CardBody>
        </Card>

        {/* Applications Section */}
        <Card className="w-full">
          <CardHeader className="flex justify-between items-center px-6 pt-6 pb-4">
            <h2 className={subtitle()}>Your Applications</h2>
          </CardHeader>
          <Divider />
          <CardBody className="px-6 py-4">
            {applications.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-default-400 mb-4">
                  You haven&apos;t applied to any jobs yet.
                </p>
                <Link href="/jobs">
                  <Button color="primary" variant="bordered">
                    Browse Jobs
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {applications.map((application) => (
                  <Card
                    key={application.id}
                    className="border-small"
                    shadow="none"
                  >
                    <CardBody className="p-4">
                      <div className="flex flex-col gap-3">
                        <div className="flex justify-between items-start">
                          <div className="flex flex-col gap-1">
                            <h3 className="text-lg font-semibold">
                              {application.job.title}
                            </h3>
                            <p className="text-default-600 text-small">
                              {application.job.company}
                            </p>
                          </div>
                          <Chip
                            color={
                              application.status === "PENDING"
                                ? "warning"
                                : application.status === "ACCEPTED"
                                  ? "success"
                                  : "danger"
                            }
                            size="sm"
                            variant="flat"
                          >
                            {application.status}
                          </Chip>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <Chip color="default" size="sm" variant="flat">
                            {application.job.location}
                          </Chip>
                          <Chip color="default" size="sm" variant="flat">
                            {application.job.type}
                          </Chip>
                          <Chip color="default" size="sm" variant="flat">
                            Applied{" "}
                            {formatDistanceToNow(
                              new Date(application.appliedAt),
                              {
                                addSuffix: true,
                              },
                            )}
                          </Chip>
                        </div>
                        <div className="flex justify-end pt-2">
                          <Link href={`/jobs/${application.job.id}`}>
                            <Button color="primary" size="sm" variant="light">
                              View Job
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </CardBody>
                  </Card>
                ))}
              </div>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
