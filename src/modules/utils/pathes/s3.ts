export const ORG_PATH = {
  root: (tenant_id: string): string => `tenant_${tenant_id}/org`,
  users: (tenant_id: string): string => `tenant_${tenant_id}/users`,
  students: (tenant_id: string): string => `tenant_${tenant_id}/students`,
  author: (tenant_id: string, id: string): string => `tenant_${tenant_id}/authors/${id}`,
  schools: (tenant_id: string, id: string): string => `tenant_${tenant_id}/schools/${id}`,
  courses: (tenant_id: string, id: string): string => `tenant_${tenant_id}/courses/${id}`,
};
