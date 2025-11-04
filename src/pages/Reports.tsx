import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, TrendingUp, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const Reports = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-br from-primary/20 to-accent/10 py-16">
          <div className="container">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Energy Reports</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Comprehensive analysis and market insights across all energy sectors
            </p>
          </div>
        </div>

        <section className="container py-12 md:py-16">
          <Tabs defaultValue="monthly" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
              <TabsTrigger value="quarterly">Quarterly</TabsTrigger>
              <TabsTrigger value="yearly">Yearly</TabsTrigger>
            </TabsList>

            <TabsContent value="monthly" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="hover:shadow-elegant transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <FileText className="h-8 w-8 text-primary" />
                      <Calendar className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <CardTitle>Oil & Gas Market Update</CardTitle>
                    <CardDescription>November 2025</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm mb-4">Production trends, price analysis, and supply-demand dynamics across global markets.</p>
                    <Button variant="outline" className="w-full">Download Report</Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-elegant transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <TrendingUp className="h-8 w-8 text-accent" />
                      <Calendar className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <CardTitle>Renewables Growth Index</CardTitle>
                    <CardDescription>November 2025</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm mb-4">Solar and wind capacity additions, installation costs, and technology advancements.</p>
                    <Button variant="outline" className="w-full">Download Report</Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-elegant transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <FileText className="h-8 w-8 text-secondary" />
                      <Calendar className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <CardTitle>Decarbonization Progress</CardTitle>
                    <CardDescription>November 2025</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm mb-4">Carbon capture projects, hydrogen economy updates, and emission reduction metrics.</p>
                    <Button variant="outline" className="w-full">Download Report</Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="quarterly" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="hover:shadow-elegant transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <FileText className="h-8 w-8 text-primary" />
                      <Calendar className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <CardTitle>Q4 2025 Energy Outlook</CardTitle>
                    <CardDescription>Oct-Dec 2025</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm mb-4">Comprehensive analysis of oil, gas, and renewable energy markets with forward projections.</p>
                    <Button variant="outline" className="w-full">Download Report</Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-elegant transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <TrendingUp className="h-8 w-8 text-accent" />
                      <Calendar className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <CardTitle>Renewable Investment Trends</CardTitle>
                    <CardDescription>Q3 2025</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm mb-4">Capital flows, project financing, and investment opportunities in clean energy sector.</p>
                    <Button variant="outline" className="w-full">Download Report</Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-elegant transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <FileText className="h-8 w-8 text-secondary" />
                      <Calendar className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <CardTitle>Global Carbon Markets</CardTitle>
                    <CardDescription>Q3 2025</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm mb-4">Carbon pricing mechanisms, trading volumes, and regulatory developments worldwide.</p>
                    <Button variant="outline" className="w-full">Download Report</Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="yearly" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="hover:shadow-elegant transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <FileText className="h-8 w-8 text-primary" />
                      <Calendar className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <CardTitle>2025 Energy Transition Report</CardTitle>
                    <CardDescription>Annual Review</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm mb-4">Comprehensive year-in-review covering all energy sectors, market shifts, policy changes, and technology breakthroughs shaping the global energy landscape.</p>
                    <Button variant="outline" className="w-full">Download Report</Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-elegant transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <TrendingUp className="h-8 w-8 text-accent" />
                      <Calendar className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <CardTitle>Global Energy Outlook 2026</CardTitle>
                    <CardDescription>Forward Projections</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm mb-4">Strategic forecasts for oil, gas, renewables, and emerging energy technologies with scenario analysis and investment recommendations.</p>
                    <Button variant="outline" className="w-full">Download Report</Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Reports;
