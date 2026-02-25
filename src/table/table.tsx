import { Table, Avatar, Skeleton, Alert, Tag } from "antd";
import type { ColumnsType, TablePaginationConfig } from "antd/es/table";
import type { SorterResult } from "antd/es/table/interface";
import { useEffect, useState, useCallback } from "react";


export interface User {
    id: number;
    username: string;
    firstName: string;
    lastName: string;
    streak: number;
    avatar: string;
    lastSeen: string;
    kepcoin: number;
    skillsRating: string;
    activityRating: string;
    country?: string;
    age?: number;
}

// filter nastroykasi
export interface TableFilters {
    search: string;
    country: string;
    ageMin: number | null;
    ageMax: number | null;
}

interface ApiResponse {
    page: number;
    pageSize: number;
    count: number;
    total: number;
    pagesCount: number;
    data: User[];
}

interface MyTableProps {
    filters: TableFilters;
}

const buildOrdering = (
    field: string | undefined,
    order: "ascend" | "descend" | null | undefined
): string | undefined => {
    if (!field || !order) return undefined;
    return order === "descend" ? `-${field}` : field;
};


const MyTable = ({ filters }: MyTableProps) => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // paginatsiya
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [total, setTotal] = useState(0);

    const [ordering, setOrdering] = useState<string | undefined>(undefined);

    // callback atb fetch atsh
    const fetchUsers = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const params = new URLSearchParams();
            params.set("page", String(page));
            params.set("page_size", String(pageSize));

            // search da value bo'lsa qo'shb o'tiladi
            if (filters.search.trim()) {
                params.set("search", filters.search.trim());
            }

            // saralasham xuddi search kabi qo'shlb o'tadi
            if (ordering) {
                params.set("ordering", ordering);
            }

            const res = await fetch(`https://kep.uz/api/users?${params.toString()}`);

            if (!res.ok) throw new Error(`Server xatosi: ${res.status}`);

            const data: ApiResponse = await res.json();
            setUsers(data.data);
            setTotal(data.total);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Noma'lum xato yuz berdi");
        } finally {
            setLoading(false);
        }
    }, [page, pageSize, filters.search, ordering]);

    // filter&paginatsiya o'zgarganda malumotlarni yana fetch atsh
    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    // serach bo'lganda 1 chi page ga o'tsh
    useEffect(() => {
        setPage(1);
    }, [filters.search, filters.country, filters.ageMin, filters.ageMax]);

    const filteredUsers = users.filter((user) => {
        if (filters.ageMin !== null && (user.age ?? 0) < filters.ageMin) return false;
        if (filters.ageMax !== null && (user.age ?? 0) > filters.ageMax) return false;

        return true;
    });

    const columns: ColumnsType<User> = [
        {
            title: "Foydalanuvchi",
            key: "user",
            width: 220,
            render: (_, record) => (
                <div className="flex items-center gap-3">
                    <Avatar
                        src={record.avatar}
                        size={40}
                        className="shrink-0 border border-gray-200"
                    />
                    <div className="min-w-0">
                        <div className="font-semibold text-gray-900 truncate">
                            {record.username}
                        </div>
                        <div className="text-gray-400 text-xs truncate">
                            {record.firstName} {record.lastName}
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: "Nomi",
            key: "firstName",
            render: (_, record) =>
                record.firstName || record.lastName
                    ? `${record.firstName} ${record.lastName}`.trim()
                    : "—",
        },
        {
            title: "Davlat",
            key: "country",
            width: 80,
            align: "center",
            render: () => <span className="text-xl">🌎</span>,
        },
        {
            title: "Yosh",
            key: "age",
            width: 70,
            align: "center",
            render: (_, record) => record.age ?? "—",
        },
        {
            // sorter
            title: "Ko'nikmalar",
            key: "skills_rating",      // API ordering ni odi
            dataIndex: "skillsRating",
            width: 130,
            align: "center",
            sorter: true,
            render: (value: string) => (
                <Tag
                    color={
                        Number(value) >= 80
                            ? "blue"
                            : Number(value) >= 50
                                ? "green"
                                : "orange"
                    }
                    className="font-semibold min-w-12 text-center"
                >
                    {value}
                </Tag>
            ),
        },
        {
            title: "Faollik",
            key: "activityRating",
            dataIndex: "activityRating",
            width: 100,
            align: "center",
            render: (value: string) => (
                <Tag color="orange" className="font-semibold min-w-10 text-center">
                    {value}
                </Tag>
            ),
        },
        {
            title: "Kontestlar",
            key: "contests",
            width: 90,
            align: "center",
            render: () => <span className="text-xl">🏆</span>,
        },
        {
            title: "Bellashuvlar",
            key: "activityRating2",
            width: 110,
            align: "center",
            render: (_, record) => (
                <span className="text-gray-700">⚔️ {record.activityRating}</span>
            ),
        },
        {
            title: "Streak",
            key: "streak",
            width: 90,
            align: "center",
            render: (_, record) => (
                <span className="text-gray-700">🔥 {record.streak}</span>
            ),
        },
        {
            title: "Kepcoin",
            key: "kepcoin",
            dataIndex: "kepcoin",
            width: 110,
            align: "center",
            sorter: true,
            render: (value: number) => (
                <span className="font-semibold text-yellow-600">
                    💰 {value.toLocaleString()}
                </span>
            ),
        },
        {
            title: "Oxirgi kirish",
            dataIndex: "lastSeen",
            key: "lastSeen",
            width: 160,
            render: (value: string) => (
                <span className="text-gray-500 text-sm">{value}</span>
            ),
        },
    ];

    // saralash o'zgarganda sortering o'zgaradi
    const handleTableChange = (
        pagination: TablePaginationConfig,
        _: Record<string, unknown>,
        sorter: SorterResult<User> | SorterResult<User>[]
    ) => {
        // Pagination
        if (pagination.current) setPage(pagination.current);
        if (pagination.pageSize) setPageSize(pagination.pageSize);


        const s = Array.isArray(sorter) ? sorter[0] : sorter;
        const newOrdering = buildOrdering(
            s?.columnKey as string | undefined,
            s?.order
        );
        setOrdering(newOrdering);
    };

    if (error) {
        return (
            <div className="mx-6 mt-4">
                <Alert
                    message="Ma'lumot yuklanmadi"
                    description={error}
                    type="error"
                    showIcon
                    action={
                        <button
                            onClick={fetchUsers}
                            className="text-blue-500 underline text-sm"
                        >
                            Qayta urinish
                        </button>
                    }
                />
            </div>
        );
    }

    const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
    const to = Math.min(page * pageSize, total);

    const MobileCards = () => {
        if (loading) {
            return (
                <div className="space-y-3 px-4">
                    {Array.from({ length: pageSize }).map((_, i) => (
                        <div key={i} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                            <Skeleton avatar active paragraph={{ rows: 2 }} />
                        </div>
                    ))}
                </div>
            );
        }

        if (filteredUsers.length === 0) {
            return (
                <div className="text-center py-16 text-gray-400">
                    <div className="text-4xl mb-2">🔍</div>
                    <div>Ma'lumot topilmadi</div>
                </div>
            );
        }

        return (
            <div className="space-y-3 px-4">
                {filteredUsers.map((user) => (
                    <div
                        key={user.id}
                        className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-3"
                    >
                        <Avatar src={user.avatar} size={48} className="shrink-0 border border-gray-200" />
                        <div className="flex-1 min-w-0">
                            <div className="font-semibold text-gray-900 truncate">{user.username}</div>
                            <div className="text-gray-400 text-xs truncate">
                                {user.firstName} {user.lastName}
                            </div>
                        </div>
                        <div className="text-right shrink-0 space-y-1">
                            <div>
                                <Tag color="blue" className="font-semibold">{user.skillsRating}</Tag>
                            </div>
                            <div className="text-yellow-600 font-semibold text-sm">
                                💰 {user.kepcoin.toLocaleString()}
                            </div>
                            <div className="text-gray-400 text-xs">{user.lastSeen}</div>
                        </div>
                    </div>
                ))}
            </div>
        );
    };

    return (
        <div>
            <div className="flex justify-between items-center mx-6 mb-3">
                <span className="text-sm text-gray-500">
                    {total > 0
                        ? `Showing ${from}–${to} of ${total.toLocaleString()}`
                        : "Ma'lumot yo'q"}
                </span>
            </div>

            {/* mobil go'rinish */}
            <div className="block lg:hidden">
                <MobileCards />

                {/* mobil pagination */}
                <div className="flex justify-center mt-4 pb-4">
                    <div className="flex gap-2 items-center">
                        <button
                            disabled={page === 1}
                            onClick={() => setPage((p) => p - 1)}
                            className="px-3 py-1 rounded border text-sm disabled:opacity-40"
                        >
                            Prev
                        </button>
                        <span className="text-sm text-gray-600">
                            {page} / {Math.ceil(total / pageSize)}
                        </span>
                        <button
                            disabled={page >= Math.ceil(total / pageSize)}
                            onClick={() => setPage((p) => p + 1)}
                            className="px-3 py-1 rounded border text-sm disabled:opacity-40"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

            <div className="hidden lg:block">
                {loading ? (
// skleton go'rinish
                    <div className="px-6">
                        {Array.from({ length: pageSize }).map((_, i) => (
                            <div key={i} className="flex gap-4 py-3 border-b border-gray-100">
                                <Skeleton.Avatar active size={40} />
                                <Skeleton active paragraph={{ rows: 1 }} title={{ width: 120 }} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <Table<User>
                        rowKey="id"
                        columns={columns}
                        dataSource={filteredUsers}
                        loading={false}
                        onChange={handleTableChange}
                        scroll={{ x: 1100 }}
                        locale={{ emptyText: "Ma'lumot topilmadi" }}
                        className="px-6"
                        pagination={{
                            current: page,
                            pageSize,
                            total,
                            showSizeChanger: true,
                            pageSizeOptions: ["10", "20", "50"],
                            showTotal: (tot, range) =>
                                `${range[0]}–${range[1]} / ${tot.toLocaleString()}`,
                            // prev/next btn lari
                            itemRender: (_, type, el) => {
                                if (type === "prev") return <span className="text-blue-500">Prev</span>;
                                if (type === "next") return <span className="text-blue-500">Next</span>;
                                return el;
                            },
                        }}
                    />
                )}
            </div>
        </div>
    );
};

export default MyTable;