'use client';

import React, { useMemo } from 'react';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import type { PerfumeBlend } from '@/lib/types';
import { scentFamilies } from '@/app/data/scents';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

interface ScentProfilePreviewProps {
  blend: PerfumeBlend;
}

export default function ScentProfilePreview({ blend }: ScentProfilePreviewProps) {
  const profileData = useMemo(() => {
    const allIngredients = [...blend.top, ...blend.middle, ...blend.base];
    if (allIngredients.length === 0) return [];
    
    const totalConcentration = allIngredients.reduce((acc, ing) => acc + ing.concentration, 0);
    if(totalConcentration === 0) return [];

    return scentFamilies.map(family => {
      const familyConcentration = allIngredients
        .filter(ing => ing.family === family)
        .reduce((acc, ing) => acc + ing.concentration, 0);

      return {
        name: family,
        value: Math.round((familyConcentration / totalConcentration) * 100),
      };
    }).filter(d => d.value > 0);
  }, [blend]);

  const chartConfig = {
    value: {
      label: 'Percentage',
      color: 'hsl(var(--primary))',
    },
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Scent Profile</CardTitle>
        <CardDescription>A visual breakdown of your fragrance.</CardDescription>
      </CardHeader>
      <CardContent>
        {profileData.length > 0 ? (
          <ChartContainer config={chartConfig} className="h-[250px] w-full">
            <ResponsiveContainer>
              <BarChart data={profileData} layout="vertical" margin={{ left: 10 }}>
                <XAxis type="number" hide />
                <YAxis
                  dataKey="name"
                  type="category"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }}
                  width={80}
                />
                <Tooltip
                  cursor={{ fill: 'hsl(var(--muted))' }}
                  content={<ChartTooltipContent 
                    formatter={(value) => `${value}%`}
                    indicator="dot"
                  />}
                />
                <Bar dataKey="value" radius={4} fill="var(--color-value)" />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        ) : (
          <div className="flex items-center justify-center h-[250px] text-muted-foreground text-sm">
            Add some ingredients to see the profile.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
