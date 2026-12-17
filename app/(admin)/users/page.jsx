import UserTable from '@/components/admin/UserTable'
import React from 'react'

const Users = () => {
  return (
    <section aria-label="Dashboard users section" className="space-y-3">
        <UserTable 
          users={users}
          filterMeta={userMeta}
          defaultPageSize={5}
        />
      </section>
  )
}

export default Users