import { useQuery } from '@tanstack/react-query';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Package, ShoppingBag, Users, DollarSign } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import api from '@/lib/api';

const AdminDashboard = () => {
  const { data: monthlySales } = useQuery({
    queryKey: ['monthly-sales'],
    queryFn: async () => {
      const response = await api.reports.getMonthlySales();
      return response.data;
    },
  });

  const { data: topSKUs } = useQuery({
    queryKey: ['top-skus'],
    queryFn: async () => {
      const response = await api.reports.getTopSKUs({ limit: 5 });
      return response.data;
    },
  });

  const { data: revenueByClient } = useQuery({
    queryKey: ['revenue-by-client'],
    queryFn: async () => {
      const response = await api.reports.getRevenueByClient();
      return response.data;
    },
  });

  // Calculate totals
  const totalRevenue = monthlySales?.reduce((acc: number, item: any) => acc + item.sales, 0) || 0;
  const totalOrders = monthlySales?.reduce((acc: number, item: any) => acc + item.orders, 0) || 0;

  const stats = [
    {
      title: 'Total Revenue',
      value: `$${totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      description: 'Total revenue this year',
    },
    {
      title: 'Total Orders',
      value: totalOrders,
      icon: ShoppingBag,
      description: 'Orders processed',
    },
    {
      title: 'Active Clients',
      value: revenueByClient?.length || 0,
      icon: Users,
      description: 'Registered shopkeepers',
    },
    {
      title: 'Top Products',
      value: topSKUs?.length || 0,
      icon: Package,
      description: 'Best-selling items',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your ice cream wholesale business
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Monthly Sales Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Sales</CardTitle>
          <CardDescription>Revenue and order trends over time</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlySales || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="sales" fill="hsl(var(--primary))" name="Revenue ($)" />
              <Bar yAxisId="right" dataKey="orders" fill="hsl(var(--accent))" name="Orders" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Top SKUs and Revenue by Client */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top Products</CardTitle>
            <CardDescription>Best-selling SKUs</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topSKUs?.map((sku: any, index: number) => (
                <div key={sku.sku} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium">{sku.productName}</p>
                      <p className="text-sm text-muted-foreground">SKU: {sku.sku}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">${sku.revenue.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">{sku.totalSold} sold</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue by Client</CardTitle>
            <CardDescription>Top spending customers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {revenueByClient?.slice(0, 5).map((client: any) => (
                <div key={client.clientId} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{client.clientName}</p>
                    <p className="text-sm text-muted-foreground">
                      {client.orderCount} orders
                    </p>
                  </div>
                  <p className="font-medium">${client.totalRevenue.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
