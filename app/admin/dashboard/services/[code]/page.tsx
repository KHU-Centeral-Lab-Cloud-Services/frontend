"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axiosClient from "@/src/lib/axiosClient";
import { API_URLS, ROUTES } from "@/constants/config";
import { Button } from "@/components/common/button";
//import EditFill from "@/public/icons/server/Edit_fill.svg";

interface ServiceDetail {
  code: string;
  name: string;
  lab: string;
  description: string;
  image: string;
  creator: string;
  created_at: string;
  updated_at: string;
  request_count: number;
  is_deleted: boolean;
  price: {
    base_price: string;
    measurement_unit: string;
  };
}

export default function ServiceDetailPage() {
  const { code } = useParams();

  const [service, setService] = useState<ServiceDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const measurementUnitLabels: Record<string, string> = {
  SAMPLE_UNIT: "نمونه",
  DURATION_MINUTE: "دقیقه",
  DURATION_HOUR: "ساعت",
  DURATION_DAY: "روز",
};
  const handleDeactivate = async () => {
  try {
    setIsDeleting(true);

    await axiosClient.delete(
      `${API_URLS.ADMIN.SERVICES.UPDATE_BASE}${code}/`
    );

    router.push(ROUTES.ADMIN_DASHBOARD.SERVICES);

  } catch (err) {
    console.error("خطا در غیرفعال کردن:", err);
  } finally {
    setIsDeleting(false);
  }
};


  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await axiosClient.get(
          `${API_URLS.ADMIN.SERVICES.GET_ALL}${code}/`
        );

        setService(res.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    if (code) {
      fetchService();
    }
  }, [code]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        در حال بارگذاری...
      </div>
    );
  }

  if (!service) {
    return (
      <div className="flex items-center justify-center h-96">
        سرویس پیدا نشد.
      </div>
    );
  }

  return (
    <div dir="rtl" className="w-[1018px] h-[778px] flex flex-col gap-8 overflow-y-auto mt-3 mr-5">
      {/* Header: title on the right, action button on the left */}
          <div className="mr-5 flex flex-col gap-4">
            <h1 className="text-2xl font-bold">
              مدیریت خدمات
            </h1>

            <h2 className="font-semibold">
              جزئیات خدمت
            </h2>

            <div className="flex justify-between items-center gap-4 w-full">
              {service.image ? (
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-45 h-28 rounded-xl object-cover"
                />
              ) : (
                <div className="w-28 h-28 rounded-xl bg-gradient-to-br from-slate-100 to-blue-100" />
              )}

              {/* <Button
                icon={<img src={EditFill.src} alt=""  className="w-4 h-4"/>}
                className="w-[163px] h-[40px] rounded-full"
              >
                ویرایش اطلاعات
              </Button> */}
            </div>
          </div>
        <div className="grid lg:grid-cols-[1fr_420px] gap-8">
          {/* Info card (renders on the right) */}
          <div className="bg-white rounded-2xl shadow-md p-8 mr-4">
            

            <div className="grid grid-cols-2 gap-y-6">
              <span className="font-semibold">نام:</span>
              <span>{service.name}</span>

              <span className="font-semibold">ایجاد کننده:</span>
              <span>{service.creator}</span>

              <span className="font-semibold">تاریخ ساخت:</span>
              <span>{service.created_at?.split(" ")[0]}</span>

              <span className="font-semibold">کد اختصاری خدمت:</span>
              <span>{service.code}</span>

              <span className="font-semibold">محاسبه بر اساس:</span>
              <span>{measurementUnitLabels[service.price.measurement_unit] ??
               service.price.measurement_unit}</span>

              <span className="font-semibold">هزینه پایه:</span>
              <span>
                {Number(service.price.base_price).toLocaleString("en-US")} تومان 
              </span>
            </div>
          </div>

          {/* Description + status (renders on the left) */}
          <div className="flex flex-col gap-4">
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h2 className="font-bold mb-5">توضیحات مربوط به خدمت</h2>
              <p className="leading-9 text-gray-600 whitespace-pre-wrap">
                {service.description || "توضیحی ثبت نشده است."}
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-6 flex items-center justify-between">
              <span className="font-semibold">تغییر وضعیت خدمت:</span>

              {service.is_deleted ? (
                <span className="w-[110px] h-[30px] flex items-center justify-center rounded-full border border-gray-300 text-gray-500 bg-gray-50 text-sm">
                  غیرفعال است
                </span>
              ) : (
                <Button
                  className="w-[110px] h-[30px] rounded-full border border-[#FF3B3B] text-[#FF3B3B] bg-white hover:bg-red-50"
                  onClick={handleDeactivate}
                  disabled={isDeleting}
                >
                  {isDeleting ? "در حال غیرفعال کردن..." : "غیرفعال کردن"}
                </Button>
              )}
            </div>
          </div>
        </div>
    </div>
  );
}
