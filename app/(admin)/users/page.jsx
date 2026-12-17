import UserTable from '@/components/admin/UserTable'
import React from 'react'
// প্রয়োজনে আপনার ডেটা ফেচ বা সার্ভিস ফাংশন ইমপোর্ট করুন, যেমন:
// import { getUsersData } from '@/services/users'

const Users = async () => {
  // উদাহরণস্বরূপ (আপনার আসল ডেটা সোর্স অনুযায়ী বদলে নিন):
  const users = []
  const userMeta = {}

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