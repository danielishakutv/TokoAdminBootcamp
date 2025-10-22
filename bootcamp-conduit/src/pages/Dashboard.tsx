import { useEffect, useState } from "react";
import { BookOpen, Users, DollarSign, GraduationCap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Layout from "@/components/Layout";
import API_URL from "@/config/api";

interface Student {
  id: number;
  name: string;
  email: string;
}

interface Course {
  id: number;
  title: string;
  type: string;
  price: string | null;
  total_students: number;
  students: Student[];
}

interface OverviewData {
  stats: {
    total_students: number;
    total_courses: number;
    free_courses: number;
    paid_courses: number;
    total_enrollments: number;
  };
  courses: Course[];
}

const Dashboard = () => {
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const res = await fetch(`${API_URL}/admin/overview`, {
          credentials: 'include', // Include cookies with request
        });
        const result = await res.json();
        setData(result);
      } catch (err) {
        console.error("Error fetching overview:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOverview();
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="text-center text-muted-foreground">Loading dashboard...</div>
      </Layout>
    );
  }

  if (!data?.stats) {
    return (
      <Layout>
        <div className="text-center text-destructive">No data available</div>
      </Layout>
    );
  }

  const stats = [
    {
      title: "Total Students",
      value: data?.stats?.total_students ?? 0,
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Total Courses",
      value: data?.stats?.total_courses ?? 0,
      icon: BookOpen,
      color: "text-indigo-600",
      bgColor: "bg-indigo-100",
    },
    {
      title: "Free Courses",
      value: data?.stats?.free_courses ?? 0,
      icon: GraduationCap,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Paid Courses",
      value: data?.stats?.paid_courses ?? 0,
      icon: DollarSign,
      color: "text-amber-600",
      bgColor: "bg-amber-100",
    },
    {
      title: "Total Enrollments",
      value: data?.stats?.total_enrollments ?? 0,
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Welcome back, Admin!</h2>
          <p className="text-muted-foreground mt-1">
            Here's a quick summary of your bootcamp activity.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {stats.map((stat) => (
            <Card key={stat.title} className="shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-semibold">{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Course Overview Section */}
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-3">Course Overview</h3>
          <div className="grid gap-6 md:grid-cols-2">
            {data?.courses?.map((course) => (
              <Card key={course.id} className="shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="flex justify-between items-center">
                    <span>{course.title}</span>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        course.type === "paid"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {course.type.toUpperCase()}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-2">
                    Total Students: <span className="font-semibold">{course.total_students}</span>
                  </p>

                  {course.students.length > 0 ? (
                    <div className="space-y-1">
                      {course.students.slice(0, 3).map((s) => (
                        <p key={s.id} className="text-sm">
                          👤 {s.name} — <span className="text-muted-foreground">{s.email}</span>
                        </p>
                      ))}
                      {course.students.length > 3 && (
                        <p className="text-xs text-muted-foreground">
                          +{course.students.length - 3} more
                        </p>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No students yet.</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
