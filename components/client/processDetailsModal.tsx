"use client";

import { useCallback } from "react";
import DataTable, { Column } from "@/components/common/datatable";
import { useModal } from "@/components/common/modal";

interface ProcessRecord {
    id: string;
    fullName: string;
    role: string;
    dateTime: string;
    description: string;
}

const MOCK_DATA: ProcessRecord[] = [
    {
        id: "1",
        fullName: "ساغر قاسم زاده",
        role: "کارشناس",
        dateTime: "۱۴۰۰/۰۵/۱۰ - ۱۲:۲۵",
        description:
            "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است...",
    },
    {
        id: "2",
        fullName: "علی اکبر هاشمی",
        role: "بازرس",
        dateTime: "۱۴۰۰/۰۵/۱۰ - ۱۴:۲۵",
        description:
            "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک  ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیکاست...",
    },
    {
        id: "3",
        fullName: "علی اکبر هاشمی",
        role: "بازرس",
        dateTime: "۱۴۰۰/۰۵/۱۰ - ۱۴:۲۵",
        description: "تغییر وضعیت درخواست به پرداخت",
    },
    {
      id: "4",
      fullName: "علی اکبر هاشمی",
      role: "بازرس",
      dateTime: "۱۴۰۰/۰۵/۱۰ - ۱۴:۲۵",
      description: "تغییر وضعیت درخواست به پرداخت",
  },
  {
      id: "5",
      fullName: "ساغر قاسم زاده",
      role: "کارشناس",
      dateTime: "۱۴۰۰/۰۵/۱۰ - ۱۲:۲۵",
      description:
         "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است...",
   },
   {
      id: "6",
      fullName: "علی اکبر هاشمی",
      role: "بازرس",
      dateTime: "۱۴۰۰/۰۵/۱۰ - ۱۴:۲۵",
      description:
         "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک  ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیکاست...",
   },
   {
      id: "7",
      fullName: "علی اکبر هاشمی",
      role: "بازرس",
      dateTime: "۱۴۰۰/۰۵/۱۰ - ۱۴:۲۵",
      description: "تغییر وضعیت درخواست به پرداخت",
   },
   {
   id: "8",
   fullName: "علی اکبر هاشمی",
   role: "بازرس",
   dateTime: "۱۴۰۰/۰۵/۱۰ - ۱۴:۲۵",
   description: "تغییر وضعیت درخواست به پرداخت",
   },
];

const PROCESS_DETAILS_COLUMNS: Column[] = [
    { key: "fullName", label: "نام و نام خانوادگی", align: "right" },
    { key: "role", label: "سمت", align: "right" },
    { key: "dateTime", label: "تاریخ و ساعت", align: "right" },
    { key: "description", label: "توضیحات", align: "right", width: "300px" },
];

const PROCESS_DETAILS_TABLE_DATA = MOCK_DATA.map((row) => ({
    key: row.id,
    fullName: row.fullName,
    role: row.role,
    dateTime: (
        <span dir="ltr" className="block text-right">
            {row.dateTime}
        </span>
    ),
    description: (
        <span className="block max-w-[300px] leading-relaxed">{row.description}</span>
    ),
}));

export function useProcessDetailsModal() {
    const { Modal, open: openModal, close: closeModal } = useModal({
        contentClassName: "flex justify-center items-center px-4",
    });

    const ProcessDetailsModal = useCallback(
        () => (
            <Modal
                title="روند درخواست و توضیحات"
                titleClassName="text-right text-2xl font-bold text-sky-10"
                panelClassName="h-[682px] max-w-4xl rounded-2xl bg-white"
            >
                <DataTable
                    data={PROCESS_DETAILS_TABLE_DATA}
                    columns={PROCESS_DETAILS_COLUMNS}
                />
            </Modal>
        ),
        [Modal]
    );

    return { ProcessDetailsModal, open: openModal, close: closeModal };
}
