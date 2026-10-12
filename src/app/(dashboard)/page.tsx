'use client';

import {
    AreaChart,
    Card,
    Col,
    DonutChart,
    Flex,
    Grid,
    Metric,
    ProgressBar,
    Text,
} from '@tremor/react';
import { useEffect } from 'react';
import { setTitle } from '@/store/slices/root';
import { AppDispatch, useDispatch } from '@/store';

interface ChartDataItem {
    date: string;
    SemiAnalysis: number;
    'The Pragmatic Engineer': number;
}

interface CityDataItem {
    name: string;
    sales: number;
}

export default function DashboardPage() {
    const dispatch: AppDispatch = useDispatch();

    const chartdata: ChartDataItem[] = [
        {
            date: 'Jan 22',
            SemiAnalysis: 2890,
            'The Pragmatic Engineer': 2338,
        },
        {
            date: 'May 22',
            SemiAnalysis: 3475,
            'The Pragmatic Engineer': 1812,
        },
    ];

    const dataFormatter = (number: number) =>
        '₺ ' + Intl.NumberFormat('tr').format(number).toString();

    const cities: CityDataItem[] = [
        {
            name: 'Türkçe',
            sales: 9000,
        },
        {
            name: 'Matematik',
            sales: 4500,
        },
    ];

    const valueFormatter = (number: number) =>
        `₺ ${Intl.NumberFormat('tr').format(number).toString()}`;

    useEffect(() => {
        dispatch(setTitle('Ana Sayfa'));
    }, [dispatch]);

    return (
        <>
            <Grid
                numItems={1}
                numItemsSm={2}
                numItemsLg={3}
                className="mb-5 gap-4">
                <Col>
                    <Card decoration="top" decorationColor="sky">
                        <Text>Kullanıcı</Text>
                        <Metric>320</Metric>
                        <Flex className="mt-4">
                            <Text>Yıllık hedefin %32'si</Text>
                            <Text>1000</Text>
                        </Flex>
                        <ProgressBar value={37} className="mt-2" />
                    </Card>
                </Col>
                <Card decoration="top" decorationColor="sky">
                    <Text>Ortalama</Text>
                    <Metric>90</Metric>
                    <Flex className="mt-4">
                        <Text>Yıllık hedefin %90'ı</Text>
                        <Text>100</Text>
                    </Flex>
                    <ProgressBar value={90} className="mt-2" />
                </Card>
                <Card decoration="top" decorationColor="sky">
                    <Text>Gelir</Text>
                    <Metric>₺ 32.000,00</Metric>
                    <Flex className="mt-4">
                        <Text>Yıllık hedefin %84'ü</Text>
                        <Text>₺ 50.000,00</Text>
                    </Flex>
                    <ProgressBar value={84} className="mt-2" />
                </Card>

                <Col numColSpan={1} numColSpanLg={2}>
                    <Card>
                        <AreaChart
                            data={chartdata}
                            index="date"
                            categories={[
                                'SemiAnalysis',
                                'The Pragmatic Engineer',
                            ]}
                            colors={['indigo', 'cyan']}
                            valueFormatter={dataFormatter}
                        />
                    </Card>
                </Col>
                <Card>
                    <DonutChart
                        className="h-72"
                        data={cities}
                        category="sales"
                        index="name"
                        valueFormatter={valueFormatter}
                        colors={[
                            'slate',
                            'violet',
                            'indigo',
                            'rose',
                            'cyan',
                            'amber',
                        ]}
                    />
                </Card>
            </Grid>
        </>
    );
}
