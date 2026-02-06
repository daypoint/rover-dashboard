import { Sidebar, SidebarSectionTitle, SidebarItem } from './Sidebar';
import { Card, CardHeader } from './Card';
import { DataTable, TableRow, TableCell, TableColumnHeader } from './DataTable';
import { Button } from './Button';
import { Label } from './Label';

export function Dashboard() {
  return (
    <div className="flex h-screen dark">
      <Sidebar>
        <SidebarSectionTitle>Main</SidebarSectionTitle>
        <SidebarItem icon="dashboard" active>Dashboard</SidebarItem>
        <SidebarItem icon="directions_car">Fleet</SidebarItem>
        <SidebarItem icon="calendar_today">Bookings</SidebarItem>
        <SidebarItem icon="map">Map View</SidebarItem>

        <SidebarSectionTitle>Operations</SidebarSectionTitle>
        <SidebarItem icon="build">Maintenance</SidebarItem>
        <SidebarItem icon="bar_chart">Analytics</SidebarItem>
        <SidebarItem icon="settings">Settings</SidebarItem>
      </Sidebar>

      <main className="flex flex-col gap-6 flex-1 p-8 overflow-auto">
        <PageHeader />
        <StatsRow />
        <RoverTable />
      </main>
    </div>
  );
}

function PageHeader() {
  return (
    <div className="flex items-center justify-between w-full">
      <div className="flex flex-col gap-1">
        <h1 className="font-[family-name:var(--font-primary)] text-2xl font-bold text-[var(--foreground)]">
          Rover Dashboard
        </h1>
        <p className="font-[family-name:var(--font-secondary)] text-sm text-[var(--muted-foreground)]">
          Manage and track your fleet from discovery
        </p>
      </div>
      <Button>
        Get Form
      </Button>
    </div>
  );
}

function StatsRow() {
  const stats = [
    { label: 'Total Active', value: '142' },
    { label: 'Available', value: '87' },
    { label: 'Finance Due', value: '48' },
    { label: 'Maintenance', value: '7' }
  ];

  return (
    <div className="flex gap-4 w-full">
      {stats.map((stat, index) => (
        <Card key={index} className="flex-1">
          <CardHeader>
            <div className="flex flex-col gap-1">
              <span className="font-[family-name:var(--font-secondary)] text-sm text-[var(--muted-foreground)]">
                {stat.label}
              </span>
              <span className="font-[family-name:var(--font-primary)] text-3xl font-bold text-[var(--card-foreground)]">
                {stat.value}
              </span>
            </div>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}

function RoverTable() {
  const rovers = [
    { id: '01', name: 'Olympus Explorer', type: 'Terrain', status: 'Available', rate: '$1,200', location: 'Valles Marineris' },
    { id: '02', name: 'Hellas Pathfinder', type: 'Cargo', status: 'Available', rate: '$2,400', location: 'Elysium Planitia' },
    { id: '03', name: 'Gale Surveyor', type: 'Science', status: 'Available', rate: '$3,100', location: 'Gale Crater' },
    { id: '04', name: 'Arcadia Hauler', type: 'Cargo', status: 'Available', rate: '$1,850', location: 'Arcadia Planitia' },
    { id: '05', name: 'Tharsis Nomad', type: 'Terrain', status: 'Available', rate: '$980', location: 'Tharsis Montes' }
  ];

  return (
    <Card className="flex-1 p-6">
      <DataTable
        searchPlaceholder="Search rovers..."
        exportLabel="Export"
        footerText="Showing 5 of 87 available rovers"
      >
        <TableRow isHeader>
          <TableColumnHeader width={50}>#</TableColumnHeader>
          <TableColumnHeader width="fill">Rover Name</TableColumnHeader>
          <TableColumnHeader width={120}>Type</TableColumnHeader>
          <TableColumnHeader width={110}>Status</TableColumnHeader>
          <TableColumnHeader width={120}>Rate / Sol</TableColumnHeader>
          <TableColumnHeader width={130}>Location</TableColumnHeader>
          <TableColumnHeader width={100}>Action</TableColumnHeader>
        </TableRow>

        {rovers.map((rover) => (
          <TableRow key={rover.id}>
            <TableCell width={50}>
              <span className="font-[family-name:var(--font-secondary)] text-sm text-[var(--foreground)]">
                {rover.id}
              </span>
            </TableCell>
            <TableCell width="fill">
              <span className="font-[family-name:var(--font-secondary)] text-sm font-medium text-[var(--foreground)]">
                {rover.name}
              </span>
            </TableCell>
            <TableCell width={120}>
              <Label variant={rover.type === 'Cargo' ? 'warning' : 'secondary'}>
                {rover.type}
              </Label>
            </TableCell>
            <TableCell width={110}>
              <Label variant="success">
                {rover.status}
              </Label>
            </TableCell>
            <TableCell width={120}>
              <span className="font-[family-name:var(--font-secondary)] text-sm text-[var(--foreground)]">
                {rover.rate}
              </span>
            </TableCell>
            <TableCell width={130}>
              <span className="font-[family-name:var(--font-secondary)] text-sm text-[var(--muted-foreground)]">
                {rover.location}
              </span>
            </TableCell>
            <TableCell width={100}>
              <Button>Rent</Button>
            </TableCell>
          </TableRow>
        ))}
      </DataTable>
    </Card>
  );
}
