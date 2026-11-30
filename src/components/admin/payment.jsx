import { useState, useEffect, useMemo } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./payment.css";

const Icon = ({ name, className = "" }) => (
  <i className={`bi bi-${name} ${className}`} aria-hidden="true" />
);

const WREATH_LAYERS = [
  { fill: "url(#pmGold)", d: "M48.7 54.6Q47.9 55 46.6 56.6Q45.3 58.2 44.6 59.8Q43.8 61.2 43.9 65.8Q44 70.2 44.7 72.4Q45.3 74.5 44.1 77.6Q42.8 80.7 42.4 81Q42 81.3 41.6 81Q41.2 80.7 40.9 77.7Q40.6 74.8 39.6 72.7Q38.6 70.7 37.8 71Q37 71.3 35.9 73.8Q34.9 76.2 34.7 79.2Q34.6 82.2 35 84.8Q35.4 87.2 36.7 90.4Q37.9 93.5 37.8 96.2Q37.6 98.9 37 98.9Q36.5 98.9 34.5 95.6Q32.5 92.3 31.6 91.6Q30.8 90.9 30 91.5Q29.3 92 28.6 95.1Q27.9 98.2 27.9 99.6Q27.8 101 28.5 103.8Q29.1 106.5 30.5 109Q31.9 111.5 34.3 113.9Q36.6 116.3 36.9 119.2Q37.3 122.1 36.7 122Q36 121.9 34.5 120Q32.9 118.1 31.1 116.6Q29.2 115.1 27.9 114.7Q26.5 114.3 26 115Q25.5 115.8 25.7 117.9Q25.9 120 27.4 124Q29 128 30.8 129.9Q32.5 131.9 36.1 133.8Q39.7 135.7 40.6 137.2Q41.6 138.7 41.6 139.5Q41.6 140.2 41.1 140.4Q40.7 140.6 37.1 138.8Q33.5 137 32.3 136.7Q31 136.3 30.3 136.5Q29.6 136.7 29.2 137.2Q28.9 137.8 28.9 138.4Q29 139 30.8 142.1Q32.5 145.2 33.7 146.7Q34.9 148.1 36.2 149.2Q37.5 150.2 39.4 150.9Q41.2 151.6 44.4 151.9Q47.5 152.2 48.9 153.8Q50.2 155.5 49.9 155.8Q49.5 156.2 44.1 155.2Q38.8 154.3 38.1 154.9Q37.4 155.5 37.6 156.5Q37.8 157.5 39.7 159.5Q41.5 161.5 43 162.6Q44.5 163.6 46.4 164.3Q48.2 165.1 50.5 165.3Q52.7 165.6 53.3 166.2Q53.9 166.8 53.3 167.4Q52.7 168.1 50.4 168.5Q48 168.8 47.5 170Q47 171.2 46.4 171.6Q45.7 172 40.9 172.4Q36 172.8 35.3 173.2Q34.6 173.6 34.7 174.4Q34.9 175.3 38.9 180.2Q42.9 185.1 43.2 185.9Q43.6 186.8 43.1 188Q42.7 189.2 39.3 195Q35.9 200.7 36 201.5Q36.1 202.3 38.1 202.5Q40 202.7 57 202.5Q74 202.2 75 201.6Q76 201 76.7 198.3Q77.4 195.5 78.2 195Q79 194.4 92.9 194.1Q106.8 193.8 108.9 194.1Q111 194.3 111.6 194.7Q112.3 195.1 112.1 195.6Q111.9 196.2 109.7 198.3Q107.6 200.5 107.5 201.3Q107.4 202.2 108.1 202.6Q108.8 203.1 109.8 202.8Q110.8 202.5 115.2 199.8Q119.8 197.1 120.6 196.8Q121.5 196.6 122.6 196.9Q123.8 197.3 127.8 200.1Q131.8 202.9 132.9 203.1Q134 203.4 134.5 202.9Q135.1 202.5 135.1 201.7Q135 201 134.4 199.9Q133.7 198.8 132.2 197.3Q130.7 195.9 130.8 195.3Q130.9 194.8 133.1 194.4Q135.2 194.1 141.5 194.1Q147.8 194 155.5 194.4Q163.2 194.7 163.9 195.4Q164.5 196 165 198.7Q165.6 201.4 166.7 201.9Q167.8 202.4 178.4 202.3Q189 202.3 197.2 202.6Q205.5 202.9 206.2 202.7Q206.8 202.5 206.8 201.4Q206.8 200.2 203.6 195.1Q200.4 190 199.9 188.5Q199.4 187 199.9 185.9Q200.4 184.8 203.9 180.4Q207.5 176 207.8 174.7Q208.2 173.4 207.6 173.1Q207 172.8 202.2 172.3Q197.5 171.8 196.1 170.4Q194.7 168.9 192.6 168.5Q190.5 168.1 190.1 167.7Q189.6 167.3 190 166.9Q190.3 166.5 193.3 165.7Q196.2 164.9 197.9 164.1Q199.5 163.2 202.3 160.1Q205.2 157 205.3 156.1Q205.3 155.2 204 154.8Q202.8 154.4 198.1 155.5Q193.5 156.6 193.1 156.3Q192.6 156.1 193.8 154.8Q195 153.4 198.4 152.5Q201.8 151.5 204.5 150.1Q207.2 148.8 209.4 146.3Q211.6 143.8 212.8 141.4Q214 139 213.9 138.5Q213.9 138.1 213.4 137.7Q213 137.3 211 137.4Q209 137.5 205.4 139.2Q201.8 141 201.5 140.9Q201.2 140.8 201.1 140.1Q201.1 139.5 202.2 137.8Q203.3 136.1 207.1 133.6Q211 131.1 212.4 129.8Q213.8 128.5 214.7 126.9Q215.6 125.2 216.8 121.8Q217.9 118.2 217.9 116.7Q217.9 115.1 217 114.8Q216 114.5 213.9 115.8Q211.8 117.1 209.2 119.8Q206.6 122.4 206.4 122.2Q206.1 121.9 206.2 119.2Q206.4 116.5 208.9 114.1Q211.4 111.6 212.2 110.4Q213 109.2 213.9 106.9Q214.8 104.5 215.2 102.1Q215.5 99.8 214.8 95.9Q214.1 92.1 213.7 91.8Q213.2 91.5 212.5 91.8Q211.8 92.1 210.9 93.1Q210.1 94 208.4 97.3Q206.8 100.6 206.5 100.6Q206.1 100.7 205.9 100.3Q205.7 100 205.3 97.6Q204.9 95.2 206.1 92.5Q207.2 89.8 208.4 85.6Q209.5 81.5 209.2 79.4Q208.8 77.2 207.5 74.2Q206.1 71.1 205.6 70.9Q205 70.7 204.4 71.3Q203.8 71.8 202.5 76.1Q201.2 80.4 201 80.7Q200.7 80.9 199.8 80.6Q199 80.4 198.5 81.4Q198.1 82.4 197.7 82.4Q197.2 82.4 193.7 80.5Q190.3 78.6 189.5 78.8Q188.8 79.1 190.2 82.4Q191.6 85.7 192.7 87.4Q193.7 89 197.6 91.7Q201.5 94.4 202.8 96.1Q204.2 97.7 203.9 99.6Q203.6 101.4 203.3 101.7Q203 102 200.4 99.6Q197.7 97.3 196 96.4Q194.3 95.4 193.6 95.8Q193 96.1 193.8 100.4Q194.6 104.8 195.3 106.2Q195.9 107.8 197 109.5Q198.2 111.2 200.9 113.4Q203.5 115.6 204.2 117.2Q204.9 118.8 204.2 121Q203.5 123.2 203 123.6Q202.5 124 200.2 120.2Q197.9 116.4 196.8 115.6Q195.8 114.7 195.1 115.1Q194.4 115.5 194.1 117.1Q193.8 118.8 193.8 122.8Q193.8 126.8 194.9 129.8Q196 132.8 197.5 135.3Q199 137.8 199.1 138.4Q199.1 139 198.2 141.4Q197.3 143.8 195.7 146.1Q194.2 148.5 194 148Q193.9 147.5 194.3 145.9Q194.7 144.2 193.9 140.2Q193.1 136.2 192.2 134.8Q191.4 133.3 190.4 133.8Q189.5 134.3 187.3 139.3Q185.1 144.2 185 150Q185 155.7 184.5 156.7Q183.9 157.7 183.1 157.8Q182.3 157.9 181.7 157.7Q181.2 157.4 180.6 154.7Q180.1 152.1 179.4 151.7Q178.7 151.3 177.9 151.7Q177.1 152.1 174.8 154.5Q172.5 156.8 170.5 157.1Q168.5 157.4 159.1 157Q149.8 156.5 127.2 156.5Q104.8 156.5 88.2 156.9Q71.8 157.4 70.6 156.9Q69.5 156.4 66.6 153.8Q63.8 151.3 63.1 151.8Q62.5 152.3 61.9 154.6Q61.3 156.9 60.3 157.3Q59.3 157.7 58.7 157.4Q58.2 157.1 57.9 156.4Q57.6 155.7 57.4 149.1Q57.3 142.5 55.2 138.4Q53 134.4 52.6 134.2Q52.3 134 51.9 134.2Q51.5 134.4 50.3 136.4Q49.2 138.5 48.6 140.6Q48.1 142.8 48 144.7Q48 146.7 47.2 146Q46.4 145.2 45.2 142Q43.9 138.8 44 138Q44.1 137.2 46.2 133.4Q48.4 129.5 49.1 127.1Q49.8 124.8 49.3 119.9Q48.9 115.1 48.3 114.9Q47.7 114.7 46.8 115.4Q45.9 116 43.2 120.3Q40.5 124.6 40 124.3Q39.6 124 39.3 122.5Q39.1 121 39.3 118.5Q39.5 116 42.2 113.4Q44.9 110.7 46.1 109Q47.4 107.2 48.2 105.1Q49.1 103 49.7 99.4Q50.3 95.8 49.7 95.4Q49 95 47.5 95.6Q46 96.2 43.2 98.8Q40.3 101.3 39.9 100.8Q39.5 100.2 39.7 98.6Q39.8 97 40.3 96.3Q40.8 95.7 43.8 93.7Q46.7 91.8 48.1 90.5Q49.4 89.2 50.2 88Q51.1 86.8 52.7 83.1Q54.3 79.5 54 78.9Q53.7 78.3 52.8 78.3Q52 78.3 49.9 79.3Q47.8 80.3 46.5 81.7Q45.1 83.1 44.7 83.2Q44.3 83.3 44 82.7Q43.7 82 44.5 79.9Q45.3 77.8 46.4 76.9Q47.5 76 51.1 75Q54.8 74.1 56.3 72.9Q57.9 71.7 60.1 69.1Q62.3 66.5 62.1 66.1Q61.9 65.7 61.3 65.5Q60.7 65.3 57 65.9Q53.2 66.5 53.2 65.3Q53.3 64 52.3 64.2Q51.4 64.4 51.2 64.2Q51 63.9 50.8 59.7Q50.6 55.5 50 54.9Q49.5 54.2 48.7 54.6ZM104.2 175.3Q103.9 174.8 104.4 174.6Q105 174.3 105.4 174.8Q105.8 175.3 105.2 175.5Q104.5 175.7 104.2 175.3ZM194.5 55.2Q192.5 53.3 192 54.2Q191.4 55 191.5 59.6Q191.5 64.3 190.9 64.3Q190.3 64.3 189.4 63.6Q188.4 62.8 188.9 63.9Q189.5 65 189.2 65.7Q188.9 66.4 185.7 65.9Q182.5 65.4 182 65.5Q181.5 65.7 181.3 66.1Q181.2 66.5 182.3 68.1Q183.3 69.7 184.6 71Q185.8 72.3 187.8 73.4Q189.8 74.5 192.7 75.4Q195.7 76.4 196.8 77.3Q197.8 78.2 197.6 76.6Q197.5 75 198.1 73.5Q198.7 72 198.8 69.5Q198.9 67 198.7 64.9Q198.5 62.8 197.5 59.9Q196.5 57 194.5 55.2ZM167.6 36Q166.7 35.9 166.3 36.8Q165.9 37.8 166 39.1Q166.1 40.4 165.5 41.1Q165 41.8 166.4 43.4Q167.8 45 168 45.6Q168.1 46.2 165.9 47.2Q163.6 48.2 163.5 48.6Q163.5 49 164.6 49.7Q165.8 50.4 167.1 50.7Q168.5 51 169.9 50.9Q171.2 50.9 172.6 50.2Q174 49.5 174.6 49.6Q175.2 49.7 176.8 51.2Q178.4 52.6 178.7 53.2Q179 53.9 178.6 54.2Q178.2 54.4 175.3 54.8Q172.4 55.2 172.2 55.6Q171.9 56 172.4 56.7Q172.8 57.4 174.5 58.5Q176.2 59.6 178.1 60.4Q180 61.1 181.5 61.3Q183 61.5 184.1 61Q185.3 60.6 186.3 61Q187.4 61.3 186.6 59.4Q185.8 57.5 185.5 52.9Q185.1 48.2 184.2 46.4Q183.3 44.6 181.1 42.8Q178.9 41 178.4 41Q177.9 41 177.8 41.6Q177.6 42.3 178 45.8Q178.5 49.4 178.2 49.7Q177.9 49.9 177.5 49.8Q177 49.7 174.9 48Q172.8 46.2 172.3 43.5Q171.8 40.8 171.2 39.4Q170.5 38.1 169.5 37Q168.5 36 167.6 36ZM99.8 33.5Q100.1 32.8 98.7 32.3Q97.2 31.8 95 32Q92.8 32.3 91.5 33Q90.3 33.8 89.3 35.4Q88.4 36.9 90.2 37.3Q92 37.7 93.2 37.5Q94.5 37.3 97 35.8Q99.5 34.3 99.8 33.5ZM144.4 32Q144 32.4 144.3 33.1Q144.6 33.9 146.7 35.4Q148.8 36.9 152.1 37.4Q155.5 37.8 156.4 38.4Q157.3 39 157.2 39.6Q157.2 40.1 154.5 41.3Q151.9 42.4 151.7 42.9Q151.6 43.4 152.1 43.8Q152.5 44.2 154.4 44.6Q156.2 45.1 157.7 45Q159.2 44.8 161.5 43Q163.7 41.2 163.5 39.1Q163.4 37 162.1 34.9Q160.8 32.9 160.4 33.1Q160 33.3 160.1 35.3Q160.1 37.2 159.8 37.6Q159.4 38 158.4 37.3Q157.3 36.7 155.6 34.9Q154 33.1 153 32.6Q152 32 149.6 31.7Q147.2 31.3 146 31.5Q144.8 31.7 144.4 32ZM86 32Q85.8 31.2 85 31.1Q84.2 31 82.3 32.2Q80.4 33.3 78.8 37.3Q77.1 41.2 76 42.3Q75 43.4 74.6 43.4Q74.1 43.4 73.9 43.1Q73.7 42.7 74 41.1Q74.2 39.5 74 38.2Q73.8 36.9 73 36.6Q72.2 36.4 71.4 36.8Q70.5 37.3 68.9 39.7Q67.2 42 66.5 45.5Q65.7 49 64.6 50.3Q63.5 51.7 63 51.7Q62.6 51.7 62.2 51.2Q61.9 50.7 62.2 48.5Q62.5 46.3 62.3 45.1Q62.1 44 61.4 43.9Q60.8 43.9 59.5 45Q58.3 46.1 57.4 47.3Q56.6 48.5 56.1 49.8Q55.7 51 55.2 56.7Q54.7 62.4 55.6 62.1Q56.5 61.8 58.1 62Q59.8 62.2 61.5 61.9Q63.2 61.6 65 60.9Q66.8 60.2 68 59.3Q69.2 58.4 69.5 57.7Q69.9 57 69.5 56.3Q69.2 55.7 67.8 55.4Q66.5 55.1 64.7 55.1Q62.9 55.1 63.5 54.1Q64 53 64.8 52.4Q65.5 51.8 66.5 51.6Q67.5 51.3 68.9 51.9Q70.3 52.4 72.1 52.4Q74 52.5 76.4 51.5Q78.9 50.6 79.1 49.9Q79.4 49.3 78.9 48.8Q78.5 48.2 75.2 47.9Q72 47.6 72.1 47.1Q72.1 46.6 73.1 45.9Q74 45.2 75.6 44.6Q77.2 44.1 79.8 45Q82.2 45.8 84.8 45.5Q87.2 45.1 88.4 44.6Q89.6 44.1 89.9 43.5Q90.1 43 89.8 42.5Q89.4 42 86.8 40.8Q84.2 39.6 85 38.3Q85.9 37 86 34.9Q86.2 32.8 86 32Z" },
  { fill: "#b08944", d: "M109.4 199.9Q108.2 201.4 108.5 201.8Q108.8 202.1 109.4 202Q110 201.9 113.1 199.9Q116.3 198 119 196.7Q121.8 195.4 127.1 198.9Q132.5 202.4 133.1 202.5Q133.7 202.5 134 202.1Q134.3 201.7 133.4 200.1Q132.5 198.5 130.1 196.8Q127.8 195.2 124.8 194.9Q121.8 194.6 118.8 194.9Q115.8 195.3 113.2 196.8Q110.5 198.3 109.4 199.9ZM67.2 194.9Q58.9 195.2 59.3 195.7Q59.8 196.2 66.5 198.7Q73.2 201.3 74.1 201.2Q74.9 201 75.5 200Q76.1 199 76.3 197.4Q76.4 195.8 75.9 195.2Q75.5 194.6 67.2 194.9ZM165.5 197.9Q165.7 200.2 166.3 200.9Q167 201.6 168.5 201.5Q170 201.4 172.1 200.3Q174.2 199.1 178.5 197.6Q182.7 196 183.1 195.6Q183.5 195.1 174.9 194.7Q166.3 194.2 165.8 194.8Q165.3 195.5 165.5 197.9ZM82.2 180.2Q82.1 179.4 81.7 180.8Q81.3 182.1 80.8 182.4Q80.3 182.6 79.6 182.5Q78.9 182.3 79 182.6Q79 182.8 79.7 183Q80.5 183.2 81.2 182.9Q81.8 182.6 82.1 181.8Q82.4 181 82.2 180.2ZM125.2 178.8Q125 176.4 124.9 178.9Q124.7 181.5 125.1 182.2Q125.4 182.9 126 183Q126.6 183.2 126 182.2Q125.3 181.2 125.2 178.8ZM95.4 179.2Q95.3 176.4 95.2 178.8Q95.1 181.2 94.4 181.9Q93.8 182.5 93.1 182Q92.4 181.5 92.1 179.1Q91.9 176.7 91.8 179.1Q91.8 181.5 92.3 182.2Q92.8 183 93.6 183Q94.5 183 95 182.5Q95.5 182 95.4 179.2ZM87.7 177Q88.9 176.3 86.1 176.9Q83.3 177.4 82.8 177.7Q82.4 178 84.4 177.8Q86.5 177.6 87.7 177ZM130.5 178.8Q130 175.4 130 178.7Q130 182 130.5 182.6Q131.1 183.1 132 183.1Q133 183 133.4 182.5Q133.9 182 133.8 181.2Q133.8 180.4 133.6 180.3Q133.4 180.2 132.9 181.3Q132.4 182.4 131.7 182.3Q130.9 182.1 130.5 178.8ZM153.1 174.4Q152.2 173.9 153 174.7Q153.7 175.5 153.8 178.9Q154 182.2 154.5 182.7Q155 183.1 156 183Q156.9 183 157.4 182.1Q157.9 181.2 158 178.5Q158.1 175.8 158.7 175Q159.3 174.2 158.5 174.6Q157.7 175 157.4 178.3Q157.1 181.5 156.4 182Q155.8 182.6 155.2 181.9Q154.5 181.2 154.3 178Q154 174.8 153.1 174.4ZM124.4 174.5Q124.1 174 123.4 174Q122.8 174 122.2 174.5Q121.7 175 121.4 178.3Q121.1 181.5 120.6 182Q120 182.6 119.2 182.2Q118.4 181.7 118.3 179.2Q118.2 176.8 117.9 176.3Q117.6 175.7 117.6 178.1Q117.6 180.5 118.1 181.7Q118.6 183 119.3 183.1Q120 183.3 120.7 182.8Q121.5 182.4 121.8 179.1Q122.1 175.8 122.7 175.2Q123.3 174.5 124 174.7Q124.7 174.9 124.4 174.5ZM136 171.2Q135.5 171.5 135.5 171.8Q135.6 172.1 136.6 171.9Q137.7 171.7 138.4 172.5Q139.1 173.3 139 172.5Q138.9 171.8 138.4 171.4Q138 171 137.3 170.9Q136.5 170.8 136 171.2ZM93.1 171.1Q92.4 171.4 92.2 172.1Q92 172.9 92.8 172.3Q93.5 171.6 95.9 171.8Q98.3 171.9 98.4 172.6Q98.5 173.2 97.5 173.8Q96.6 174.5 97.7 174.9Q98.8 175.3 99.1 177.3Q99.3 179.2 99.9 180.4Q100.5 181.5 101.2 182.1Q102 182.7 102.8 182.9Q103.6 183 102.3 182.1Q101.1 181.2 100.4 180Q99.7 178.8 99.7 177.4Q99.6 176 100.2 174.2Q100.8 172.5 99.4 171.7Q98 170.9 95.9 170.9Q93.8 170.8 93.1 171.1ZM164.5 177.7Q164.6 174 164 172.9Q163.3 171.8 162.3 171.2Q161.2 170.6 159.2 170.9Q157.2 171.3 156 171Q154.8 170.7 151.8 170.8Q148.8 170.9 148.1 171.7Q147.4 172.5 147.3 175.6Q147.2 178.7 146.9 179.3Q146.5 179.8 146.3 179.3Q146 178.7 145.9 175.4Q145.8 172 145.4 171.5Q144.9 171 144.2 170.9Q143.5 170.9 142.8 171.7Q142.1 172.5 142.2 175.7Q142.3 178.8 142.5 175.7Q142.7 172.5 143.1 172.1Q143.5 171.6 144 171.6Q144.5 171.7 145 172.6Q145.5 173.5 145.3 177.8Q145.1 182.1 142 182.5Q139 182.9 138.1 182.5Q137.3 182.1 136.4 181.1Q135.5 180.1 135.5 180.5Q135.4 180.8 136.1 181.7Q136.8 182.7 137.8 183.1Q138.8 183.6 141.7 183.5Q144.7 183.4 145.6 182.7Q146.5 182 147.4 182.5Q148.3 183.1 149.1 183.1Q150 183.1 150.5 182.4Q151 181.7 150.9 179.4Q150.8 177.2 150.5 179.6Q150.2 182.1 149.5 182.3Q148.8 182.5 148.3 181.9Q147.8 181.2 147.8 177.4Q147.8 173.5 148.1 172.7Q148.4 171.9 151.2 171.6Q154 171.3 155.6 171.7Q157.2 172 159 171.7Q160.7 171.3 161.7 171.8Q162.7 172.3 163.3 173.4Q163.9 174.5 163.9 177.7Q164 181 163.6 181.7Q163.2 182.4 162.7 182.4Q162.3 182.5 161.9 182.1Q161.5 181.7 161.2 178.9Q160.9 176 160.7 176.4Q160.5 176.8 160.7 179.4Q160.8 182 161.2 182.4Q161.6 182.9 162.3 183Q163 183.1 163.7 182.3Q164.4 181.5 164.5 177.7ZM123.2 170.8Q122.4 171 124.2 171.4Q126 171.9 127 172.9Q128.1 174 127.9 173.4Q127.8 172.9 126.9 172Q126 171.1 125 170.8Q124 170.6 123.2 170.8ZM103.1 171Q102.2 171.3 104.6 171.5Q107 171.7 107.7 172.3Q108.5 172.8 109.1 173.9Q109.7 175 109.6 176.1Q109.6 177.2 107.6 177.8Q105.7 178.4 105.9 179Q106.2 179.5 105.7 180Q105.2 180.5 106.6 180.3Q108 180.1 108.6 180.7Q109.3 181.4 111.3 182.3Q113.2 183.2 114.1 182.5Q114.9 181.7 115.1 178.6Q115.3 175.5 116 174.8Q116.6 174 116.1 174Q115.6 174 115.2 174.4Q114.8 174.8 114.6 178Q114.3 181.2 114 181.8Q113.6 182.3 113.1 182.4Q112.5 182.5 111.9 181.5Q111.3 180.5 111.5 176.4Q111.7 172.3 112.2 171.8Q112.8 171.4 115.9 171.2Q119.1 170.9 118.4 170.7Q117.7 170.5 115 170.7Q112.3 170.9 111.8 171.2Q111.2 171.6 110.7 172.6Q110.2 173.6 108.2 172.2Q106.2 170.7 105.1 170.6Q104 170.6 103.1 171ZM83 170.1Q82.3 170.4 82.1 171.8Q81.9 173.2 82.2 173.8Q82.5 174.4 82.8 174.4Q83.1 174.4 82.8 173.7Q82.5 173 82.5 172.1Q82.6 171.3 83.1 170.8Q83.5 170.4 84.5 170.5Q85.5 170.6 86 171.2Q86.5 171.8 86.3 172.5Q86.1 173.2 85.2 173.9Q84.4 174.6 85 174.5Q85.5 174.5 86.2 174Q86.8 173.5 87 172.6Q87.2 171.8 86.7 171Q86.2 170.2 85 170Q83.8 169.8 83 170.1ZM133.2 167.5Q132.7 166.7 132 166.7Q131.3 166.7 130.7 167.2Q130.1 167.8 130.3 169.1Q130.6 170.5 130.3 171.9Q130 173.4 130.8 172.4Q131.5 171.4 132.6 172.1Q133.6 172.8 133.7 170.5Q133.8 168.3 133.2 167.5ZM131.1 167.7Q131.3 167.3 132.1 167.5Q133 167.6 132.8 168.5Q132.6 169.4 131.8 169.2Q131 168.9 130.9 168.5Q130.8 168 131.1 167.7ZM89.7 168.8Q89.1 168.1 88.1 167.5Q87.2 167 83.5 166.8Q79.8 166.6 79.2 166.8Q78.7 167.1 78.5 167.9Q78.3 168.8 78.3 174.3Q78.4 179.8 78.8 173.9Q79.2 167.9 80 167.6Q80.8 167.3 84 167.4Q87.2 167.6 88.2 168.1Q89.1 168.7 89.8 169.8Q90.5 170.8 90.5 170.2Q90.4 169.5 89.7 168.8ZM64.7 153.1Q63.8 152.6 63.5 154Q63.2 155.3 63.9 154.9Q64.5 154.5 65.8 155.3Q67.2 156.1 66.3 154.8Q65.5 153.5 64.7 153.1ZM51.6 154.8Q49.8 152.7 51.5 155.5Q53.2 158.2 53.8 158.8Q54.4 159.3 53.9 158.2Q53.4 157 51.6 154.8ZM204.3 127.5Q204.3 126.2 203.7 127Q203.1 127.8 201.9 132.4Q200.7 137 199.3 140.5Q197.8 144 197.9 144.6Q197.9 145.2 198.4 144.8Q198.8 144.4 199.9 141.2Q200.9 138.1 201.8 136.5Q202.7 135 203.5 131.9Q204.4 128.8 204.3 127.5ZM39.1 125.1Q38.3 120.1 38.2 123.3Q38.1 126.5 39 130.2Q40 134 40.9 135.6Q41.8 137.2 43.2 141.6Q44.6 146 46.5 148.7Q48.4 151.3 47 148.2Q45.5 145 42.8 137.5Q40 130 39.1 125.1ZM205.3 119.9Q205.2 118.9 204.8 120.3Q204.4 121.7 204.5 122.8Q204.6 123.9 205 122.4Q205.4 121 205.3 119.9ZM205.6 107.7Q205.3 106.9 205 107.9Q204.8 109 205.1 110.3Q205.5 111.6 205.7 110.1Q206 108.5 205.6 107.7ZM38.2 106.4Q37.8 105.5 37.4 107Q37 108.5 37.3 110.8Q37.5 113.1 38.1 110.2Q38.6 107.3 38.2 106.4ZM38.8 98.6Q38.7 97.4 38.4 98.2Q38.1 99 38.1 100.2Q38.1 101.5 38.5 100.6Q38.9 99.7 38.8 98.6ZM201.1 85.1Q200.4 83.8 200.3 84.8Q200.2 85.8 200.7 87.1Q201.2 88.4 201.5 88.6Q201.9 88.8 201.9 87.7Q201.9 86.5 201.1 85.1Z" },
  { fill: "#a9792e", d: "" },
];

const PremiumBadge = ({ size = 220, label = "Premium", className = "" }) => (
  <svg
    className={`premium-badge-svg ${className}`}
    width={size}
    height={(size * 228) / 237}
    viewBox="0 0 237 228"
    role="img"
    aria-label={`${label} badge`}
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="pmBlue" gradientUnits="userSpaceOnUse" x1="76" y1="0" x2="167" y2="0">
        <stop offset="0" stopColor="#3153C6" />
        <stop offset="0.47" stopColor="#2C4CBC" />
        <stop offset="0.53" stopColor="#15307F" />
        <stop offset="1" stopColor="#112A74" />
      </linearGradient>
      <linearGradient id="pmGold" gradientUnits="userSpaceOnUse" x1="25" y1="0" x2="212" y2="0">
        <stop offset="0" stopColor="#F0B33A" />
        <stop offset="0.5" stopColor="#F2B93F" />
        <stop offset="1" stopColor="#F3C253" />
      </linearGradient>
      <mask id="pmRoofHole">
        <rect width="237" height="228" fill="#fff" />
        <circle cx="121.7" cy="74.3" r="4.4" fill="#000" />
      </mask>
    </defs>

    {WREATH_LAYERS.map((l, i) => (
      <path key={i} d={l.d} fill={l.fill} fillRule="evenodd" />
    ))}

    <g fill="url(#pmBlue)">
      <polygon points="121.7,58 167,86.5 76,86.5" mask="url(#pmRoofHole)" />
      <rect x="80.8" y="90.5" width="82" height="8.8" rx="1.6" />
      <rect x="84.5" y="101.2" width="11.8" height="33" rx="1.2" />
      <rect x="105.3" y="101.2" width="11.9" height="33" rx="1.2" />
      <rect x="126" y="101.2" width="12" height="33" rx="1.2" />
      <rect x="146.8" y="101.2" width="12.2" height="33" rx="1.2" />
      <rect x="79.6" y="136" width="84.2" height="5.6" rx="1.6" />
      <rect x="76.8" y="141.6" width="89.4" height="4.4" rx="2.2" />
    </g>

    <text
      x="121.5"
      y="181.8"
      textAnchor="middle"
      fontFamily="'Poppins','Nunito','Segoe UI',Arial,sans-serif"
      fontWeight="700"
      fontSize="21"
      fill="#3b2812"
      textLength={label === "Premium" ? 87 : undefined}
      lengthAdjust="spacingAndGlyphs"
    >
      {label}
    </text>
  </svg>
);

function StatIconSvg({ type }) {
  if (type === "institute") {
    return (
      <svg className="stat-custom-svg" viewBox="0 0 48 48" aria-hidden="true">
        <polygon points="24,8 8,18 40,18" fill="#1b4fd8" />
        <rect x="9" y="19" width="30" height="3" rx="1" fill="#1642b8" />
        <rect x="12" y="23" width="4" height="12" rx="1" fill="#1b4fd8" />
        <rect x="19" y="23" width="4" height="12" rx="1" fill="#1b4fd8" />
        <rect x="25" y="23" width="4" height="12" rx="1" fill="#1b4fd8" />
        <rect x="32" y="23" width="4" height="12" rx="1" fill="#1b4fd8" />
        <rect x="9" y="36" width="30" height="4" rx="1.5" fill="#1642b8" />
      </svg>
    );
  }

  if (type === "calendar") {
    return (
      <svg className="stat-custom-svg" viewBox="0 0 48 48" aria-hidden="true">
        <rect x="10" y="12" width="28" height="26" rx="4" fill="#1b4fd8" />
        <rect x="12.5" y="19" width="23" height="16.5" rx="2.5" fill="#ffffff" />
        <rect x="15" y="9" width="3.5" height="6" rx="1.75" fill="#1642b8" />
        <rect x="29.5" y="9" width="3.5" height="6" rx="1.75" fill="#1642b8" />
        <g fill="#1b4fd8">
          <rect x="16" y="22.5" width="3.5" height="3.5" rx="0.8" />
          <rect x="22.25" y="22.5" width="3.5" height="3.5" rx="0.8" />
          <rect x="28.5" y="22.5" width="3.5" height="3.5" rx="0.8" />
          <rect x="16" y="28.5" width="3.5" height="3.5" rx="0.8" />
          <rect x="22.25" y="28.5" width="3.5" height="3.5" rx="0.8" />
          <rect x="28.5" y="28.5" width="3.5" height="3.5" rx="0.8" />
        </g>
      </svg>
    );
  }

  if (type === "rupee") {
    return (
      <svg className="stat-custom-svg" viewBox="0 0 48 48" aria-hidden="true">
        <defs>
          <linearGradient id="rupeeCoinGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffe17d" />
            <stop offset="60%" stopColor="#f5b82e" />
            <stop offset="100%" stopColor="#de9612" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="14.5" fill="url(#rupeeCoinGrad)" />
        <circle
          cx="24"
          cy="24"
          r="11.5"
          fill="none"
          stroke="#fff3c4"
          strokeWidth="1.2"
          opacity="0.7"
        />
        <text
          x="24"
          y="29.5"
          textAnchor="middle"
          fill="#7c4a03"
          fontFamily="Inter, Arial, sans-serif"
          fontSize="16.5"
          fontWeight="800"
        >
          ₹
        </text>
      </svg>
    );
  }

  return (
    <svg className="stat-custom-svg" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="14.5" cy="20" r="4.3" fill="#2c63f0" />
      <path d="M8.5 33.5c0-3.4 2.7-6 6-6s6 2.6 6 6v1.5H8.5v-1.5z" fill="#2c63f0" />
      <circle cx="33.5" cy="20" r="4.3" fill="#2c63f0" />
      <path d="M27.5 33.5c0-3.4 2.7-6 6-6s6 2.6 6 6v1.5H27.5v-1.5z" fill="#2c63f0" />
      <circle cx="24" cy="17.5" r="5.2" fill="#1746cf" />
      <path d="M16.2 34c0-4.2 3.5-7.4 7.8-7.4s7.8 3.2 7.8 7.4v1.5H16.2V34z" fill="#1746cf" />
    </svg>
  );
}

function CrownBadgeSvg() {
  return (
    <svg className="crown-inline-svg" viewBox="0 0 28 20" aria-hidden="true">
      <defs>
        <linearGradient id="crownGoldGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe15c" />
          <stop offset="100%" stopColor="#f2a007" />
        </linearGradient>
      </defs>
      <path
        d="M3 16L1.5 6.5L8.5 11L14 3.5L19.5 11L26.5 6.5L25 16H3Z"
        fill="url(#crownGoldGrad)"
        stroke="#e09200"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <rect x="3" y="16.5" width="22" height="2.4" rx="1.2" fill="#e59800" />
    </svg>
  );
}

function UpiArrowsIcon({ className = "" }) {
  return (
    <svg
      className={`upi-arrows-svg ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 43 50"
      role="img"
      aria-label="UPI arrows"
    >
      <polygon points="14.6,1.3 27,20.5 3.8,39.2" fill="#F08428" />
      <polygon
        points="19.6,1.8 21.6,0.8 34.2,20 12.8,40.8 11.4,38.2 14.6,27.5 22,20.2"
        fill="#17792F"
      />
    </svg>
  );
}

function HeroPaymentIllustration() {
  return (
    <svg
      className="payment-hero-svg"
      viewBox="0 0 1600 900"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1477ff" />
          <stop offset=".48" stopColor="#0644d5" />
          <stop offset="1" stopColor="#061d83" />
        </linearGradient>
        <linearGradient id="stripe" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9ccaff" />
          <stop offset="1" stopColor="#d8eaff" />
        </linearGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff04b" />
          <stop offset=".5" stopColor="#ffbd16" />
          <stop offset="1" stopColor="#f58b00" />
        </linearGradient>
        <linearGradient id="chip" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff06a" />
          <stop offset="1" stopColor="#ffae00" />
        </linearGradient>
        <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="12" />
          <feOffset dy="12" />
          <feComponentTransfer>
            <feFuncA type="linear" slope=".3" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g transform="rotate(-13 730 450)" filter="url(#shadow)">
        <rect
          x="230"
          y="125"
          width="1040"
          height="660"
          rx="85"
          fill="url(#card)"
          stroke="#1675ff"
          strokeWidth="5"
        />
        <rect x="300" y="245" width="900" height="105" rx="30" fill="url(#stripe)" />
        <rect
          x="345"
          y="415"
          width="180"
          height="130"
          rx="25"
          fill="url(#chip)"
          stroke="#ffd94b"
          strokeWidth="5"
        />
        <path
          d="M435 415 V545 M345 480 H525"
          stroke="#e89a00"
          strokeWidth="9"
          fill="none"
        />
        <path
          d="M360 445 H510 M360 515 H510"
          stroke="#ffe66a"
          strokeWidth="5"
          fill="none"
        />
        <g fill="#6faaff">
          <rect x="350" y="585" width="180" height="42" rx="21" />
          <rect x="570" y="585" width="160" height="42" rx="21" />
          <rect x="770" y="585" width="160" height="42" rx="21" />
          <rect x="350" y="675" width="180" height="42" rx="21" />
          <rect x="570" y="675" width="160" height="42" rx="21" />
        </g>
      </g>

      <g filter="url(#shadow)">
        <path
          d="M1110 275
            Q1160 325 1370 350
            L1370 540
            Q1370 735 1210 820
            L1170 842
            L1130 820
            Q970 735 970 540
            L970 350
            Q1080 325 1110 275 Z"
          fill="url(#gold)"
          stroke="#ffe45a"
          strokeWidth="12"
          strokeLinejoin="round"
        />
        <path
          d="M1110 335
            Q1160 375 1310 395
            L1310 545
            Q1310 690 1170 780
            Q1030 690 1030 545
            L1030 395
            Q1080 375 1110 335 Z"
          fill="none"
          stroke="#ff9200"
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <path
          d="M1085 560 L1160 630 L1300 475"
          fill="none"
          stroke="#ffffff"
          strokeWidth="38"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      <g fill="url(#gold)">
        <path d="M1450 70 Q1465 140 1535 155 Q1465 170 1450 240 Q1435 170 1365 155 Q1435 140 1450 70Z" />
        <path d="M210 565 Q225 630 290 645 Q225 660 210 725 Q195 660 130 645 Q195 630 210 565Z" />
        <circle cx="410" cy="110" r="27" />
        <circle cx="1550" cy="315" r="22" />
        <circle cx="140" cy="350" r="19" />
        <circle cx="1510" cy="700" r="12" />
      </g>
    </svg>
  );
}

function LocalDynamicQR({ payload }) {
  const size = 21;
  const cells = useMemo(() => {
    let hash = 2166136261;
    for (let i = 0; i < payload.length; i += 1) {
      hash ^= payload.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    const isFinder = (r, c) =>
      (r < 7 && c < 7) ||
      (r < 7 && c >= size - 7) ||
      (r >= size - 7 && c < 7);

    const finderFilled = (r, c) => {
      const lr = r >= size - 7 ? r - (size - 7) : r;
      const lc = c >= size - 7 ? c - (size - 7) : c;
      if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
      if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
      return false;
    };

    const matrix = [];
    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        if (isFinder(r, c)) {
          if (finderFilled(r, c)) matrix.push({ r, c });
        } else {
          const bit = ((hash >>> ((r * 7 + c * 13) % 31)) ^ (r * 31 + c * 17)) & 1;
          if (bit === 1) matrix.push({ r, c });
        }
      }
    }
    return matrix;
  }, [payload]);

  return (
    <svg
      className="dynamic-qr-svg"
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label="Dynamic payment QR code"
    >
      <rect width={size} height={size} fill="#ffffff" />
      {cells.map(({ r, c }) => (
        <rect
          key={`${r}-${c}`}
          x={c}
          y={r}
          width={1}
          height={1}
          fill="#111d4a"
        />
      ))}
    </svg>
  );
}

function StatCard({ iconType, title, value, subtitle, color, showCrown = false }) {
  return (
    <div className="payment-stat-card">
      <div className={`payment-stat-icon ${color}`}>
        <StatIconSvg type={iconType} />
      </div>
      <div className="payment-stat-content">
        <span>{title}</span>
        <div className="payment-stat-value-row">
          <strong>{value}</strong>
          {showCrown && <CrownBadgeSvg />}
        </div>
        <small>{subtitle}</small>
      </div>
    </div>
  );
}

export default function Payment() {
  const [activeMethod, setActiveMethod] = useState("card");
  const [showQR, setShowQR] = useState(false);
  const [paymentModal, setPaymentModal] = useState(null);
  const [paymentDone, setPaymentDone] = useState(false);
  const [amountInput, setAmountInput] = useState("999.00");
  const [showAll, setShowAll] = useState(false);

  const [showSupportModal, setShowSupportModal] = useState(false);
  const [supportTopic, setSupportTopic] = useState("Billing & Invoices");
  const [supportEmail, setSupportEmail] = useState("");
  const [supportMessage, setSupportMessage] = useState("");
  const [supportSent, setSupportSent] = useState(false);

  const [transactions, setTransactions] = useState([
    { date: "15 Oct 2026", id: "TOS-202610-D62C6815", amount: "₹150.00", method: "Bank Transfer" },
    { date: "10 Oct 2026", id: "TOS-202610-A81B5621", amount: "₹999.00", method: "UPI" },
    { date: "08 Oct 2026", id: "TOS-202610-B42D9120", amount: "₹500.00", method: "Credit Card" },
    { date: "01 Oct 2026", id: "TOS-202610-C31A7142", amount: "₹250.00", method: "Net Banking" }
  ]);

  const closeAllModals = () => {
    setShowQR(false);
    setPaymentModal(null);
    setPaymentDone(false);
    setShowSupportModal(false);
    setSupportSent(false);
  };

  useEffect(() => {
    if (!showQR && !paymentModal && !showSupportModal) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeAllModals();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showQR, paymentModal, showSupportModal]);

  const methodConfig = {
    card: {
      name: "Credit / Debit Card",
      cta: "Pay Now",
      desc: "Enter amount and confirm card authorization locally."
    },
    upi: {
      name: "UPI",
      cta: "Continue with UPI",
      desc: "Instant UPI request generated dynamically for PMC20261001."
    },
    netbanking: {
      name: "Net Banking",
      cta: "Continue to Bank",
      desc: "Select bank reference and log net banking transaction."
    },
    transfer: {
      name: "Bank Transfer",
      cta: "View Bank Details",
      desc: "IFSC: TALN0001026 • A/C: 902610014582 • Ref: PMC20261001"
    }
  };

  const openPaymentPopup = () => {
    setPaymentDone(false);
    setPaymentModal(activeMethod);
  };

  const confirmLocalPayment = (e) => {
    e.preventDefault();
    const numeric = parseFloat(amountInput);
    const formatted = `₹${(Number.isFinite(numeric) && numeric > 0 ? numeric : 999).toFixed(2)}`;
    const randomSuffix =
      Math.random().toString(36).substring(2, 6).toUpperCase() +
      Math.floor(1000 + Math.random() * 9000);
    const newTx = {
      date: "26 Nov 2026",
      id: `TOS-202611-${randomSuffix}`,
      amount: formatted,
      method: methodConfig[paymentModal || activeMethod].name
    };
    setTransactions((prev) => [newTx, ...prev]);
    setPaymentDone(true);
  };

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    setSupportSent(true);
  };

  const qrPayload = `upi://pay?pa=talentos@okaxis&pn=TalentOS&tr=PMC20261001&am=${encodeURIComponent(amountInput || "999.00")}&cu=INR`;

  return (
    <div className="payment">
    <div className="payment-app">
      <main className="payment-main">
        <div className="payment-content">


          <section className="payment-hero">
            <div className="payment-hero-art">
              <HeroPaymentIllustration />
            </div>

            <div className="payment-hero-text">
              <h1>TalentOS Payment Gateway</h1>
              <p>Manage your subscription, view invoices and make secure payments.</p>
            </div>

            <div className="secure-badge">
              <Icon name="shield-check" />
              <span>Secure &amp; Encrypted</span>
            </div>
          </section>


          <section className="payment-stats">
            <StatCard
              iconType="institute"
              title="Institute Plan"
              value="Premium Plan"
              subtitle="Active Subscription"
              color="blue"
              showCrown
            />
            <StatCard
              iconType="calendar"
              title="Next Renewal"
              value="Oct 10, 2027"
              subtitle="(1 Year)"
              color="blue"
            />
            <StatCard
              iconType="rupee"
              title="Amount Due"
              value="₹0.00"
              subtitle="No dues ✓"
              color="gold"
            />
            <StatCard
              iconType="students"
              title="Total Students"
              value="1,250"
              subtitle="Enrolled"
              color="blue"
            />
          </section>


          <section className="payment-middle-grid">


            <div className="payment-panel subscription-panel">
              <div className="payment-panel-heading">
                <h2><span />Subscription Details</h2>
              </div>

              <div className="subscription-body">
                <div className="subscription-top">

                  <div className="premium-emblem">
                    <PremiumBadge size={185} label="Premium" />
                  </div>

                  <div className="subscription-info">
                    <div className="subscription-row">
                      <span>Plan Name</span>
                      <strong>Premium Plan</strong>
                    </div>
                    <div className="subscription-row">
                      <span>Subscription ID</span>
                      <strong>PMC20261001</strong>
                    </div>
                    <div className="subscription-row">
                      <span>Start Date</span>
                      <strong>10 Oct 2026</strong>
                    </div>
                    <div className="subscription-row">
                      <span>End Date</span>
                      <strong>09 Oct 2027</strong>
                    </div>
                    <div className="subscription-row">
                      <span>Status</span>
                      <strong>
                        <span className="status-pill">
                          <Icon name="check-circle-fill" />
                          Active
                        </span>
                      </strong>
                    </div>
                  </div>
                </div>

                <div className="subscription-message">
                  <Icon name="info-circle-fill" />
                  <p>Your subscription is active. You can access all premium features.</p>
                </div>
              </div>
            </div>


            <div className="payment-panel methods-panel">
              <div className="payment-panel-heading methods-heading">
                <h2><span />Payment Methods</h2>
              </div>

              <div className="payment-tabs">
                <button
                  type="button"
                  className={activeMethod === "card" ? "selected" : ""}
                  onClick={() => setActiveMethod("card")}
                >
                  <Icon name="credit-card-2-front" />
                  Credit / Debit Card
                </button>

                <button
                  type="button"
                  className={activeMethod === "upi" ? "selected" : ""}
                  onClick={() => setActiveMethod("upi")}
                >
                  <UpiArrowsIcon className="upi-tab-icon" />
                  UPI
                </button>

                <button
                  type="button"
                  className={activeMethod === "netbanking" ? "selected" : ""}
                  onClick={() => setActiveMethod("netbanking")}
                >
                  <Icon name="bank" />
                  Net Banking
                </button>

                <button
                  type="button"
                  className={activeMethod === "transfer" ? "selected" : ""}
                  onClick={() => setActiveMethod("transfer")}
                >
                  <Icon name="arrow-left-right" />
                  Bank Transfer
                </button>
              </div>

              <div className="payment-method-content">
                {activeMethod === "card" && (
                  <div className="card-payment-layout">
                    <div className="bank-card-visual">
                      <div className="card-top">
                        <div className="chip">
                          <span />
                        </div>
                        <Icon name="wifi" className="card-contactless" />
                      </div>
                      <div className="card-number">
                        1234&nbsp; 5678&nbsp; 9012&nbsp; 3456
                      </div>
                      <div className="card-bottom">
                        <span>TALENTOS</span>
                        <div className="mastercard"><i /><i /></div>
                      </div>
                    </div>

                    <div className="card-payment-info">
                      <h3>Pay Securely with Your Card</h3>
                      <p>Visa, Mastercard, Rupay cards are accepted.</p>
                      <button type="button" className="pay-now-button" onClick={openPaymentPopup}>
                        <Icon name="credit-card-2-front-fill" />
                        Pay Now
                      </button>
                    </div>
                  </div>
                )}

                {activeMethod === "upi" && (
                  <div className="alternate-payment">
                    <div className="alternate-payment-icon upi-alternate">
                      <UpiArrowsIcon className="upi-large-icon" />
                    </div>
                    <div>
                      <h3>Pay Instantly with UPI</h3>
                      <p>Use Google Pay, PhonePe, Paytm or any UPI application.</p>
                      <button type="button" className="pay-now-button" onClick={openPaymentPopup}>
                        Continue with UPI
                      </button>
                    </div>
                  </div>
                )}

                {activeMethod === "netbanking" && (
                  <div className="alternate-payment">
                    <div className="alternate-payment-icon">
                      <Icon name="bank" />
                    </div>
                    <div>
                      <h3>Net Banking</h3>
                      <p>Make a secure payment through your bank account.</p>
                      <button type="button" className="pay-now-button" onClick={openPaymentPopup}>
                        Continue to Bank
                      </button>
                    </div>
                  </div>
                )}

                {activeMethod === "transfer" && (
                  <div className="alternate-payment">
                    <div className="alternate-payment-icon">
                      <Icon name="arrow-left-right" />
                    </div>
                    <div>
                      <h3>Bank Transfer</h3>
                      <p>Transfer funds directly using your bank details.</p>
                      <button type="button" className="pay-now-button" onClick={openPaymentPopup}>
                        View Bank Details
                      </button>
                    </div>
                  </div>
                )}

                <div className="payment-or">
                  <span />
                  <b>OR</b>
                  <span />
                </div>

                <button type="button" className="scan-qr-button" onClick={() => setShowQR(true)}>
                  <Icon name="qr-code-scan" />
                  Scan QR Code
                </button>
              </div>
            </div>
          </section>


          <section className="payment-bottom-grid">
            <div className="payment-panel transactions-panel">
              <div className="transactions-heading">
                <h2><span />Recent Transactions</h2>
                <button type="button" onClick={() => setShowAll(!showAll)}>
                  {showAll ? "Show Less" : "View All"}
                  <Icon name="arrow-right" />
                </button>
              </div>

              <div className="transaction-table-wrapper">
                <table className="transaction-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Transaction ID</th>
                      <th>Amount</th>
                      <th>Method</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(showAll ? transactions : transactions.slice(0, 1)).map(item => (
                      <tr key={item.id}>
                        <td>{item.date}</td>
                        <td>{item.id}</td>
                        <td>{item.amount}</td>
                        <td>{item.method}</td>
                        <td>
                          <span className="transaction-status">
                            <Icon name="check-circle-fill" />
                            Verified
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="payment-support">
              <div className="support-icon">
                <Icon name="headset" />
              </div>
              <div className="support-content">
                <h3>Need Help?</h3>
                <p>Our support team is here to assist you with payments.</p>
                <button
                  type="button"
                  className="support-cta-btn"
                  onClick={() => {
                    setSupportSent(false);
                    setShowSupportModal(true);
                  }}
                >
                  Contact Support
                </button>
              </div>
            </div>
          </section>

          <footer className="payment-mobile-footer">
            © 2026 TalentOS. All rights reserved.
          </footer>
        </div>
      </main>


      {showSupportModal && (
        <div className="payment-modal-overlay" onClick={closeAllModals}>
          <div className="payment-qr-modal support-modal-card" onClick={e => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close support popup"
              onClick={closeAllModals}
            >
              <Icon name="x-lg" />
            </button>

            <div className="modal-qr-icon support-modal-icon">
              <Icon name={supportSent ? "check-circle-fill" : "headset"} />
            </div>

            <h2>{supportSent ? "Request Submitted" : "Contact Payment Support"}</h2>
            <p>
              {supportSent
                ? "Your query has been logged for subscription PMC20261001."
                : "Subscription ID: PMC20261001 • Mon–Sat, 9 AM–7 PM IST"}
            </p>

            {!supportSent ? (
              <form className="dynamic-pay-form" onSubmit={handleSupportSubmit}>
                <label className="dynamic-pay-label">
                  <span>Topic</span>
                  <select
                    value={supportTopic}
                    onChange={(e) => setSupportTopic(e.target.value)}
                  >
                    <option value="Billing & Invoices">Billing &amp; Invoices</option>
                    <option value="Failed or Pending Payment">Failed or Pending Payment</option>
                    <option value="Subscription Renewal">Subscription Renewal</option>
                    <option value="Student Seat Count">Student Seat Count</option>
                  </select>
                </label>

                <label className="dynamic-pay-label">
                  <span>Your Email</span>
                  <input
                    type="email"
                    placeholder="admin@institute.edu"
                    value={supportEmail}
                    onChange={(e) => setSupportEmail(e.target.value)}
                    required
                  />
                </label>

                <label className="dynamic-pay-label">
                  <span>Message</span>
                  <textarea
                    rows={3}
                    placeholder="Describe your payment or invoice question..."
                    value={supportMessage}
                    onChange={(e) => setSupportMessage(e.target.value)}
                    required
                  />
                </label>

                <button type="submit" className="pay-now-button">
                  <Icon name="send-fill" />
                  Send to Support
                </button>
              </form>
            ) : (
              <div className="dynamic-pay-success">
                <strong>Topic: {supportTopic}</strong>
                <small>Reply sent to: {supportEmail || "registered admin email"}</small>
                <button type="button" className="scan-qr-button" onClick={closeAllModals}>
                  Close Window
                </button>
              </div>
            )}
          </div>
        </div>
      )}


      {paymentModal && (
        <div className="payment-modal-overlay" onClick={closeAllModals}>
          <div className="payment-qr-modal payment-action-modal" onClick={e => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close payment popup"
              onClick={closeAllModals}
            >
              <Icon name="x-lg" />
            </button>

            <div className="modal-qr-icon">
              <Icon name={paymentDone ? "check-circle-fill" : "shield-lock-fill"} />
            </div>

            <h2>{paymentDone ? "Payment Recorded" : methodConfig[paymentModal].name}</h2>
            <p>{methodConfig[paymentModal].desc}</p>

            {!paymentDone ? (
              <form className="dynamic-pay-form" onSubmit={confirmLocalPayment}>
                <label className="dynamic-pay-label">
                  <span>Amount (INR)</span>
                  <input
                    type="number"
                    step="0.01"
                    min="1"
                    value={amountInput}
                    onChange={(e) => setAmountInput(e.target.value)}
                    required
                  />
                </label>

                <button type="submit" className="pay-now-button">
                  <Icon name="check2-circle" />
                  Confirm ₹{Number(amountInput || 0).toFixed(2)}
                </button>
              </form>
            ) : (
              <div className="dynamic-pay-success">
                <strong>Added to Recent Transactions</strong>
                <small>Subscription ID: PMC20261001 • Status: Verified</small>
                <button type="button" className="scan-qr-button" onClick={closeAllModals}>
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}


      {showQR && (
        <div className="payment-modal-overlay" onClick={closeAllModals}>
          <div className="payment-qr-modal" onClick={e => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close QR popup"
              onClick={closeAllModals}
            >
              <Icon name="x-lg" />
            </button>

            <div className="modal-qr-icon">
              <Icon name="qr-code" />
            </div>

            <h2>Scan QR Code</h2>
            <p>Scan using your UPI application to make a payment.</p>

            <div className="qr-placeholder">
              <LocalDynamicQR payload={qrPayload} />
            </div>

            <strong>TalentOS Payment Gateway</strong>
            <small>Dynamic local QR for PMC20261001 • ₹{Number(amountInput || 999).toFixed(2)}</small>
          </div>
        </div>
      )}
    </div>
    </div>
  );
}