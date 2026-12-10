/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 31.0, "minX": 0.0, "maxY": 890.0, "series": [{"data": [[0.0, 31.0], [0.1, 47.0], [0.2, 50.0], [0.3, 53.0], [0.4, 54.0], [0.5, 55.0], [0.6, 56.0], [0.7, 57.0], [0.8, 58.0], [0.9, 59.0], [1.0, 60.0], [1.1, 61.0], [1.2, 62.0], [1.3, 63.0], [1.4, 64.0], [1.5, 65.0], [1.6, 67.0], [1.7, 68.0], [1.8, 69.0], [1.9, 69.0], [2.0, 70.0], [2.1, 71.0], [2.2, 72.0], [2.3, 73.0], [2.4, 74.0], [2.5, 75.0], [2.6, 77.0], [2.7, 78.0], [2.8, 79.0], [2.9, 80.0], [3.0, 81.0], [3.1, 82.0], [3.2, 83.0], [3.3, 84.0], [3.4, 85.0], [3.5, 86.0], [3.6, 87.0], [3.7, 87.0], [3.8, 88.0], [3.9, 89.0], [4.0, 90.0], [4.1, 91.0], [4.2, 92.0], [4.3, 93.0], [4.4, 94.0], [4.5, 94.0], [4.6, 95.0], [4.7, 96.0], [4.8, 97.0], [4.9, 97.0], [5.0, 98.0], [5.1, 99.0], [5.2, 99.0], [5.3, 100.0], [5.4, 101.0], [5.5, 101.0], [5.6, 102.0], [5.7, 103.0], [5.8, 104.0], [5.9, 104.0], [6.0, 105.0], [6.1, 106.0], [6.2, 107.0], [6.3, 108.0], [6.4, 108.0], [6.5, 109.0], [6.6, 110.0], [6.7, 111.0], [6.8, 111.0], [6.9, 112.0], [7.0, 113.0], [7.1, 114.0], [7.2, 114.0], [7.3, 115.0], [7.4, 115.0], [7.5, 116.0], [7.6, 117.0], [7.7, 117.0], [7.8, 118.0], [7.9, 118.0], [8.0, 119.0], [8.1, 120.0], [8.2, 120.0], [8.3, 121.0], [8.4, 122.0], [8.5, 122.0], [8.6, 123.0], [8.7, 124.0], [8.8, 124.0], [8.9, 125.0], [9.0, 125.0], [9.1, 126.0], [9.2, 127.0], [9.3, 127.0], [9.4, 128.0], [9.5, 128.0], [9.6, 129.0], [9.7, 129.0], [9.8, 130.0], [9.9, 130.0], [10.0, 131.0], [10.1, 131.0], [10.2, 132.0], [10.3, 132.0], [10.4, 132.0], [10.5, 133.0], [10.6, 133.0], [10.7, 134.0], [10.8, 134.0], [10.9, 134.0], [11.0, 135.0], [11.1, 135.0], [11.2, 136.0], [11.3, 136.0], [11.4, 136.0], [11.5, 137.0], [11.6, 137.0], [11.7, 137.0], [11.8, 138.0], [11.9, 138.0], [12.0, 139.0], [12.1, 139.0], [12.2, 139.0], [12.3, 140.0], [12.4, 140.0], [12.5, 141.0], [12.6, 141.0], [12.7, 142.0], [12.8, 142.0], [12.9, 142.0], [13.0, 143.0], [13.1, 143.0], [13.2, 143.0], [13.3, 144.0], [13.4, 144.0], [13.5, 144.0], [13.6, 145.0], [13.7, 145.0], [13.8, 145.0], [13.9, 146.0], [14.0, 146.0], [14.1, 146.0], [14.2, 147.0], [14.3, 147.0], [14.4, 147.0], [14.5, 148.0], [14.6, 148.0], [14.7, 148.0], [14.8, 148.0], [14.9, 149.0], [15.0, 149.0], [15.1, 149.0], [15.2, 150.0], [15.3, 150.0], [15.4, 150.0], [15.5, 151.0], [15.6, 151.0], [15.7, 151.0], [15.8, 152.0], [15.9, 152.0], [16.0, 152.0], [16.1, 153.0], [16.2, 153.0], [16.3, 153.0], [16.4, 154.0], [16.5, 154.0], [16.6, 154.0], [16.7, 155.0], [16.8, 155.0], [16.9, 155.0], [17.0, 156.0], [17.1, 156.0], [17.2, 156.0], [17.3, 156.0], [17.4, 157.0], [17.5, 157.0], [17.6, 157.0], [17.7, 157.0], [17.8, 157.0], [17.9, 158.0], [18.0, 158.0], [18.1, 158.0], [18.2, 158.0], [18.3, 158.0], [18.4, 159.0], [18.5, 159.0], [18.6, 159.0], [18.7, 159.0], [18.8, 160.0], [18.9, 160.0], [19.0, 160.0], [19.1, 160.0], [19.2, 160.0], [19.3, 161.0], [19.4, 161.0], [19.5, 161.0], [19.6, 161.0], [19.7, 161.0], [19.8, 161.0], [19.9, 162.0], [20.0, 162.0], [20.1, 162.0], [20.2, 162.0], [20.3, 162.0], [20.4, 163.0], [20.5, 163.0], [20.6, 163.0], [20.7, 163.0], [20.8, 163.0], [20.9, 164.0], [21.0, 164.0], [21.1, 164.0], [21.2, 164.0], [21.3, 164.0], [21.4, 165.0], [21.5, 165.0], [21.6, 165.0], [21.7, 165.0], [21.8, 165.0], [21.9, 166.0], [22.0, 166.0], [22.1, 166.0], [22.2, 166.0], [22.3, 166.0], [22.4, 167.0], [22.5, 167.0], [22.6, 167.0], [22.7, 167.0], [22.8, 167.0], [22.9, 168.0], [23.0, 168.0], [23.1, 168.0], [23.2, 168.0], [23.3, 168.0], [23.4, 169.0], [23.5, 169.0], [23.6, 169.0], [23.7, 169.0], [23.8, 169.0], [23.9, 169.0], [24.0, 170.0], [24.1, 170.0], [24.2, 170.0], [24.3, 170.0], [24.4, 170.0], [24.5, 170.0], [24.6, 171.0], [24.7, 171.0], [24.8, 171.0], [24.9, 171.0], [25.0, 171.0], [25.1, 171.0], [25.2, 171.0], [25.3, 172.0], [25.4, 172.0], [25.5, 172.0], [25.6, 172.0], [25.7, 172.0], [25.8, 172.0], [25.9, 173.0], [26.0, 173.0], [26.1, 173.0], [26.2, 173.0], [26.3, 173.0], [26.4, 173.0], [26.5, 173.0], [26.6, 174.0], [26.7, 174.0], [26.8, 174.0], [26.9, 174.0], [27.0, 174.0], [27.1, 174.0], [27.2, 174.0], [27.3, 175.0], [27.4, 175.0], [27.5, 175.0], [27.6, 175.0], [27.7, 175.0], [27.8, 175.0], [27.9, 175.0], [28.0, 176.0], [28.1, 176.0], [28.2, 176.0], [28.3, 176.0], [28.4, 176.0], [28.5, 176.0], [28.6, 177.0], [28.7, 177.0], [28.8, 177.0], [28.9, 177.0], [29.0, 177.0], [29.1, 177.0], [29.2, 178.0], [29.3, 178.0], [29.4, 178.0], [29.5, 178.0], [29.6, 178.0], [29.7, 178.0], [29.8, 179.0], [29.9, 179.0], [30.0, 179.0], [30.1, 179.0], [30.2, 179.0], [30.3, 179.0], [30.4, 179.0], [30.5, 180.0], [30.6, 180.0], [30.7, 180.0], [30.8, 180.0], [30.9, 180.0], [31.0, 180.0], [31.1, 181.0], [31.2, 181.0], [31.3, 181.0], [31.4, 181.0], [31.5, 181.0], [31.6, 181.0], [31.7, 181.0], [31.8, 181.0], [31.9, 182.0], [32.0, 182.0], [32.1, 182.0], [32.2, 182.0], [32.3, 182.0], [32.4, 182.0], [32.5, 182.0], [32.6, 183.0], [32.7, 183.0], [32.8, 183.0], [32.9, 183.0], [33.0, 183.0], [33.1, 183.0], [33.2, 183.0], [33.3, 184.0], [33.4, 184.0], [33.5, 184.0], [33.6, 184.0], [33.7, 184.0], [33.8, 184.0], [33.9, 185.0], [34.0, 185.0], [34.1, 185.0], [34.2, 185.0], [34.3, 185.0], [34.4, 185.0], [34.5, 186.0], [34.6, 186.0], [34.7, 186.0], [34.8, 186.0], [34.9, 186.0], [35.0, 186.0], [35.1, 187.0], [35.2, 187.0], [35.3, 187.0], [35.4, 187.0], [35.5, 187.0], [35.6, 187.0], [35.7, 188.0], [35.8, 188.0], [35.9, 188.0], [36.0, 188.0], [36.1, 188.0], [36.2, 188.0], [36.3, 189.0], [36.4, 189.0], [36.5, 189.0], [36.6, 189.0], [36.7, 189.0], [36.8, 189.0], [36.9, 190.0], [37.0, 190.0], [37.1, 190.0], [37.2, 190.0], [37.3, 190.0], [37.4, 190.0], [37.5, 190.0], [37.6, 191.0], [37.7, 191.0], [37.8, 191.0], [37.9, 191.0], [38.0, 191.0], [38.1, 191.0], [38.2, 192.0], [38.3, 192.0], [38.4, 192.0], [38.5, 192.0], [38.6, 192.0], [38.7, 192.0], [38.8, 193.0], [38.9, 193.0], [39.0, 193.0], [39.1, 193.0], [39.2, 193.0], [39.3, 193.0], [39.4, 193.0], [39.5, 194.0], [39.6, 194.0], [39.7, 194.0], [39.8, 194.0], [39.9, 194.0], [40.0, 194.0], [40.1, 195.0], [40.2, 195.0], [40.3, 195.0], [40.4, 195.0], [40.5, 195.0], [40.6, 195.0], [40.7, 196.0], [40.8, 196.0], [40.9, 196.0], [41.0, 196.0], [41.1, 196.0], [41.2, 196.0], [41.3, 197.0], [41.4, 197.0], [41.5, 197.0], [41.6, 197.0], [41.7, 197.0], [41.8, 198.0], [41.9, 198.0], [42.0, 198.0], [42.1, 198.0], [42.2, 198.0], [42.3, 199.0], [42.4, 199.0], [42.5, 199.0], [42.6, 199.0], [42.7, 199.0], [42.8, 199.0], [42.9, 200.0], [43.0, 200.0], [43.1, 200.0], [43.2, 200.0], [43.3, 200.0], [43.4, 201.0], [43.5, 201.0], [43.6, 201.0], [43.7, 201.0], [43.8, 201.0], [43.9, 202.0], [44.0, 202.0], [44.1, 202.0], [44.2, 202.0], [44.3, 202.0], [44.4, 203.0], [44.5, 203.0], [44.6, 203.0], [44.7, 203.0], [44.8, 203.0], [44.9, 204.0], [45.0, 204.0], [45.1, 204.0], [45.2, 204.0], [45.3, 204.0], [45.4, 204.0], [45.5, 205.0], [45.6, 205.0], [45.7, 205.0], [45.8, 205.0], [45.9, 205.0], [46.0, 206.0], [46.1, 206.0], [46.2, 206.0], [46.3, 206.0], [46.4, 206.0], [46.5, 207.0], [46.6, 207.0], [46.7, 207.0], [46.8, 207.0], [46.9, 208.0], [47.0, 208.0], [47.1, 208.0], [47.2, 208.0], [47.3, 208.0], [47.4, 209.0], [47.5, 209.0], [47.6, 209.0], [47.7, 209.0], [47.8, 210.0], [47.9, 210.0], [48.0, 210.0], [48.1, 210.0], [48.2, 210.0], [48.3, 211.0], [48.4, 211.0], [48.5, 211.0], [48.6, 211.0], [48.7, 211.0], [48.8, 212.0], [48.9, 212.0], [49.0, 212.0], [49.1, 212.0], [49.2, 213.0], [49.3, 213.0], [49.4, 213.0], [49.5, 213.0], [49.6, 214.0], [49.7, 214.0], [49.8, 214.0], [49.9, 214.0], [50.0, 215.0], [50.1, 215.0], [50.2, 215.0], [50.3, 215.0], [50.4, 215.0], [50.5, 216.0], [50.6, 216.0], [50.7, 216.0], [50.8, 216.0], [50.9, 217.0], [51.0, 217.0], [51.1, 217.0], [51.2, 217.0], [51.3, 218.0], [51.4, 218.0], [51.5, 218.0], [51.6, 218.0], [51.7, 219.0], [51.8, 219.0], [51.9, 219.0], [52.0, 219.0], [52.1, 219.0], [52.2, 220.0], [52.3, 220.0], [52.4, 220.0], [52.5, 220.0], [52.6, 221.0], [52.7, 221.0], [52.8, 221.0], [52.9, 221.0], [53.0, 222.0], [53.1, 222.0], [53.2, 222.0], [53.3, 223.0], [53.4, 223.0], [53.5, 223.0], [53.6, 223.0], [53.7, 223.0], [53.8, 224.0], [53.9, 224.0], [54.0, 224.0], [54.1, 224.0], [54.2, 225.0], [54.3, 225.0], [54.4, 225.0], [54.5, 226.0], [54.6, 226.0], [54.7, 226.0], [54.8, 226.0], [54.9, 227.0], [55.0, 227.0], [55.1, 227.0], [55.2, 227.0], [55.3, 228.0], [55.4, 228.0], [55.5, 228.0], [55.6, 228.0], [55.7, 229.0], [55.8, 229.0], [55.9, 229.0], [56.0, 230.0], [56.1, 230.0], [56.2, 230.0], [56.3, 231.0], [56.4, 231.0], [56.5, 231.0], [56.6, 231.0], [56.7, 232.0], [56.8, 232.0], [56.9, 232.0], [57.0, 233.0], [57.1, 233.0], [57.2, 233.0], [57.3, 233.0], [57.4, 234.0], [57.5, 234.0], [57.6, 234.0], [57.7, 234.0], [57.8, 235.0], [57.9, 235.0], [58.0, 235.0], [58.1, 235.0], [58.2, 236.0], [58.3, 236.0], [58.4, 236.0], [58.5, 237.0], [58.6, 237.0], [58.7, 237.0], [58.8, 238.0], [58.9, 238.0], [59.0, 238.0], [59.1, 239.0], [59.2, 239.0], [59.3, 240.0], [59.4, 240.0], [59.5, 240.0], [59.6, 240.0], [59.7, 241.0], [59.8, 241.0], [59.9, 242.0], [60.0, 242.0], [60.1, 242.0], [60.2, 242.0], [60.3, 243.0], [60.4, 243.0], [60.5, 243.0], [60.6, 244.0], [60.7, 244.0], [60.8, 244.0], [60.9, 245.0], [61.0, 245.0], [61.1, 245.0], [61.2, 246.0], [61.3, 246.0], [61.4, 246.0], [61.5, 247.0], [61.6, 247.0], [61.7, 247.0], [61.8, 248.0], [61.9, 248.0], [62.0, 248.0], [62.1, 248.0], [62.2, 249.0], [62.3, 249.0], [62.4, 249.0], [62.5, 250.0], [62.6, 250.0], [62.7, 250.0], [62.8, 250.0], [62.9, 251.0], [63.0, 251.0], [63.1, 251.0], [63.2, 252.0], [63.3, 252.0], [63.4, 253.0], [63.5, 253.0], [63.6, 253.0], [63.7, 253.0], [63.8, 254.0], [63.9, 254.0], [64.0, 254.0], [64.1, 255.0], [64.2, 255.0], [64.3, 255.0], [64.4, 255.0], [64.5, 256.0], [64.6, 256.0], [64.7, 256.0], [64.8, 257.0], [64.9, 257.0], [65.0, 257.0], [65.1, 257.0], [65.2, 258.0], [65.3, 258.0], [65.4, 258.0], [65.5, 258.0], [65.6, 259.0], [65.7, 259.0], [65.8, 259.0], [65.9, 260.0], [66.0, 260.0], [66.1, 260.0], [66.2, 261.0], [66.3, 261.0], [66.4, 261.0], [66.5, 261.0], [66.6, 262.0], [66.7, 262.0], [66.8, 262.0], [66.9, 262.0], [67.0, 263.0], [67.1, 263.0], [67.2, 264.0], [67.3, 264.0], [67.4, 264.0], [67.5, 265.0], [67.6, 265.0], [67.7, 265.0], [67.8, 265.0], [67.9, 266.0], [68.0, 266.0], [68.1, 266.0], [68.2, 267.0], [68.3, 267.0], [68.4, 268.0], [68.5, 268.0], [68.6, 268.0], [68.7, 269.0], [68.8, 269.0], [68.9, 270.0], [69.0, 270.0], [69.1, 270.0], [69.2, 271.0], [69.3, 271.0], [69.4, 271.0], [69.5, 272.0], [69.6, 272.0], [69.7, 272.0], [69.8, 273.0], [69.9, 273.0], [70.0, 274.0], [70.1, 274.0], [70.2, 274.0], [70.3, 275.0], [70.4, 275.0], [70.5, 276.0], [70.6, 276.0], [70.7, 277.0], [70.8, 277.0], [70.9, 277.0], [71.0, 278.0], [71.1, 278.0], [71.2, 278.0], [71.3, 279.0], [71.4, 279.0], [71.5, 279.0], [71.6, 280.0], [71.7, 280.0], [71.8, 281.0], [71.9, 281.0], [72.0, 282.0], [72.1, 282.0], [72.2, 282.0], [72.3, 283.0], [72.4, 283.0], [72.5, 283.0], [72.6, 284.0], [72.7, 284.0], [72.8, 284.0], [72.9, 285.0], [73.0, 285.0], [73.1, 286.0], [73.2, 286.0], [73.3, 286.0], [73.4, 287.0], [73.5, 287.0], [73.6, 288.0], [73.7, 288.0], [73.8, 289.0], [73.9, 289.0], [74.0, 289.0], [74.1, 290.0], [74.2, 290.0], [74.3, 291.0], [74.4, 291.0], [74.5, 292.0], [74.6, 292.0], [74.7, 293.0], [74.8, 293.0], [74.9, 293.0], [75.0, 294.0], [75.1, 294.0], [75.2, 295.0], [75.3, 295.0], [75.4, 296.0], [75.5, 296.0], [75.6, 297.0], [75.7, 297.0], [75.8, 298.0], [75.9, 298.0], [76.0, 299.0], [76.1, 299.0], [76.2, 300.0], [76.3, 300.0], [76.4, 300.0], [76.5, 301.0], [76.6, 301.0], [76.7, 302.0], [76.8, 302.0], [76.9, 303.0], [77.0, 303.0], [77.1, 304.0], [77.2, 304.0], [77.3, 305.0], [77.4, 305.0], [77.5, 305.0], [77.6, 306.0], [77.7, 306.0], [77.8, 307.0], [77.9, 307.0], [78.0, 308.0], [78.1, 308.0], [78.2, 309.0], [78.3, 309.0], [78.4, 310.0], [78.5, 310.0], [78.6, 311.0], [78.7, 311.0], [78.8, 312.0], [78.9, 312.0], [79.0, 313.0], [79.1, 313.0], [79.2, 314.0], [79.3, 314.0], [79.4, 315.0], [79.5, 315.0], [79.6, 316.0], [79.7, 316.0], [79.8, 317.0], [79.9, 318.0], [80.0, 318.0], [80.1, 319.0], [80.2, 320.0], [80.3, 321.0], [80.4, 321.0], [80.5, 322.0], [80.6, 323.0], [80.7, 324.0], [80.8, 324.0], [80.9, 325.0], [81.0, 326.0], [81.1, 326.0], [81.2, 327.0], [81.3, 328.0], [81.4, 328.0], [81.5, 329.0], [81.6, 330.0], [81.7, 331.0], [81.8, 331.0], [81.9, 332.0], [82.0, 333.0], [82.1, 334.0], [82.2, 334.0], [82.3, 335.0], [82.4, 336.0], [82.5, 336.0], [82.6, 337.0], [82.7, 337.0], [82.8, 338.0], [82.9, 338.0], [83.0, 339.0], [83.1, 340.0], [83.2, 340.0], [83.3, 341.0], [83.4, 342.0], [83.5, 343.0], [83.6, 343.0], [83.7, 344.0], [83.8, 345.0], [83.9, 346.0], [84.0, 346.0], [84.1, 347.0], [84.2, 348.0], [84.3, 348.0], [84.4, 349.0], [84.5, 350.0], [84.6, 350.0], [84.7, 351.0], [84.8, 352.0], [84.9, 352.0], [85.0, 353.0], [85.1, 354.0], [85.2, 355.0], [85.3, 356.0], [85.4, 357.0], [85.5, 358.0], [85.6, 359.0], [85.7, 360.0], [85.8, 361.0], [85.9, 361.0], [86.0, 362.0], [86.1, 363.0], [86.2, 364.0], [86.3, 365.0], [86.4, 365.0], [86.5, 366.0], [86.6, 367.0], [86.7, 368.0], [86.8, 369.0], [86.9, 370.0], [87.0, 371.0], [87.1, 372.0], [87.2, 373.0], [87.3, 374.0], [87.4, 375.0], [87.5, 376.0], [87.6, 377.0], [87.7, 378.0], [87.8, 379.0], [87.9, 380.0], [88.0, 382.0], [88.1, 382.0], [88.2, 384.0], [88.3, 385.0], [88.4, 386.0], [88.5, 388.0], [88.6, 389.0], [88.7, 390.0], [88.8, 391.0], [88.9, 393.0], [89.0, 394.0], [89.1, 395.0], [89.2, 397.0], [89.3, 398.0], [89.4, 400.0], [89.5, 401.0], [89.6, 403.0], [89.7, 403.0], [89.8, 405.0], [89.9, 406.0], [90.0, 406.0], [90.1, 408.0], [90.2, 409.0], [90.3, 410.0], [90.4, 411.0], [90.5, 412.0], [90.6, 413.0], [90.7, 414.0], [90.8, 415.0], [90.9, 416.0], [91.0, 418.0], [91.1, 419.0], [91.2, 420.0], [91.3, 421.0], [91.4, 423.0], [91.5, 424.0], [91.6, 425.0], [91.7, 426.0], [91.8, 427.0], [91.9, 427.0], [92.0, 428.0], [92.1, 429.0], [92.2, 430.0], [92.3, 432.0], [92.4, 433.0], [92.5, 434.0], [92.6, 437.0], [92.7, 438.0], [92.8, 440.0], [92.9, 442.0], [93.0, 443.0], [93.1, 445.0], [93.2, 446.0], [93.3, 447.0], [93.4, 449.0], [93.5, 451.0], [93.6, 453.0], [93.7, 455.0], [93.8, 456.0], [93.9, 457.0], [94.0, 459.0], [94.1, 460.0], [94.2, 463.0], [94.3, 465.0], [94.4, 467.0], [94.5, 469.0], [94.6, 470.0], [94.7, 472.0], [94.8, 473.0], [94.9, 475.0], [95.0, 477.0], [95.1, 478.0], [95.2, 481.0], [95.3, 483.0], [95.4, 485.0], [95.5, 487.0], [95.6, 490.0], [95.7, 492.0], [95.8, 495.0], [95.9, 497.0], [96.0, 499.0], [96.1, 502.0], [96.2, 504.0], [96.3, 506.0], [96.4, 507.0], [96.5, 509.0], [96.6, 511.0], [96.7, 514.0], [96.8, 517.0], [96.9, 519.0], [97.0, 521.0], [97.1, 523.0], [97.2, 525.0], [97.3, 528.0], [97.4, 530.0], [97.5, 532.0], [97.6, 534.0], [97.7, 537.0], [97.8, 539.0], [97.9, 541.0], [98.0, 543.0], [98.1, 545.0], [98.2, 549.0], [98.3, 553.0], [98.4, 560.0], [98.5, 563.0], [98.6, 565.0], [98.7, 568.0], [98.8, 572.0], [98.9, 578.0], [99.0, 581.0], [99.1, 588.0], [99.2, 592.0], [99.3, 596.0], [99.4, 603.0], [99.5, 613.0], [99.6, 623.0], [99.7, 633.0], [99.8, 639.0], [99.9, 659.0], [100.0, 890.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 8884.0, "series": [{"data": [[0.0, 1240.0], [300.0, 3120.0], [600.0, 147.0], [700.0, 3.0], [100.0, 8884.0], [200.0, 7883.0], [800.0, 1.0], [400.0, 1561.0], [500.0, 793.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 800.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 935.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 22697.0, "series": [{"data": [[0.0, 22697.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 935.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 46.03554392983548, "minX": 1.796868E12, "maxY": 50.0, "series": [{"data": [[1.796868E12, 46.03554392983548], [1.79686806E12, 50.0], [1.79686812E12, 49.685721743670044]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686812E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 59.28571428571429, "minX": 1.0, "maxY": 528.9189189189187, "series": [{"data": [[32.0, 216.22857142857146], [33.0, 173.17948717948718], [2.0, 196.0], [34.0, 173.66666666666666], [35.0, 209.96], [36.0, 253.72222222222217], [37.0, 197.8918918918919], [38.0, 188.78571428571428], [39.0, 171.91489361702125], [40.0, 200.33333333333331], [41.0, 210.0], [42.0, 489.66666666666663], [43.0, 528.9189189189187], [44.0, 226.20408163265307], [45.0, 216.16216216216216], [46.0, 215.0217391304348], [47.0, 218.93333333333334], [48.0, 361.75], [49.0, 432.55555555555554], [3.0, 220.0], [50.0, 246.28039724434086], [4.0, 202.0], [7.0, 428.2857142857143], [8.0, 59.28571428571429], [9.0, 117.70000000000002], [10.0, 80.48], [11.0, 87.29411764705884], [12.0, 73.63888888888889], [13.0, 77.70967741935483], [14.0, 85.67857142857142], [15.0, 113.65217391304348], [16.0, 122.03448275862071], [1.0, 231.0], [17.0, 154.13333333333333], [18.0, 151.27999999999997], [19.0, 157.12121212121207], [20.0, 110.53658536585367], [21.0, 96.29545454545455], [22.0, 129.55172413793102], [23.0, 151.65625], [24.0, 188.0], [25.0, 139.12500000000003], [26.0, 127.10638297872342], [27.0, 123.02380952380952], [28.0, 152.04000000000005], [29.0, 281.2], [30.0, 452.2666666666666], [31.0, 386.962962962963]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.85879316181444, 243.0659275558556]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 11365.3, "minX": 1.796868E12, "maxY": 61363.15, "series": [{"data": [[1.796868E12, 29982.016666666666], [1.79686806E12, 61363.15], [1.79686812E12, 17673.5]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.796868E12, 19280.366666666665], [1.79686806E12, 39462.6], [1.79686812E12, 11365.3]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686812E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 224.845887836416, "minX": 1.796868E12, "maxY": 277.9142945068453, "series": [{"data": [[1.796868E12, 277.9142945068453], [1.79686806E12, 224.845887836416], [1.79686812E12, 247.21195510310645]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686812E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 224.8394978198763, "minX": 1.796868E12, "maxY": 277.89121403292825, "series": [{"data": [[1.796868E12, 277.89121403292825], [1.79686806E12, 224.8394978198763], [1.79686812E12, 247.20751761942057]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686812E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.796868E12, "maxY": 1.526234805354666, "series": [{"data": [[1.796868E12, 1.526234805354666], [1.79686806E12, 0.6114118177717636], [1.79686812E12, 0.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686812E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 31.0, "minX": 1.796868E12, "maxY": 890.0, "series": [{"data": [[1.796868E12, 890.0], [1.79686806E12, 607.0], [1.79686812E12, 580.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.796868E12, 468.0], [1.79686806E12, 389.0], [1.79686812E12, 404.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.796868E12, 634.0], [1.79686806E12, 525.0], [1.79686812E12, 521.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.796868E12, 562.0], [1.79686806E12, 447.84999999999854], [1.79686812E12, 461.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.796868E12, 31.0], [1.79686806E12, 47.0], [1.79686812E12, 106.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.796868E12, 255.0], [1.79686806E12, 195.0], [1.79686812E12, 207.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686812E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 87.0, "minX": 1.0, "maxY": 615.0, "series": [{"data": [[79.0, 603.0], [81.0, 615.0], [87.0, 549.0], [88.0, 564.5], [90.0, 567.0], [97.0, 473.0], [103.0, 474.0], [104.0, 222.0], [107.0, 450.0], [109.0, 380.0], [115.0, 417.0], [112.0, 447.0], [114.0, 427.0], [117.0, 407.0], [133.0, 87.0], [131.0, 316.0], [141.0, 184.0], [142.0, 355.5], [138.0, 359.0], [151.0, 310.5], [144.0, 317.5], [156.0, 341.5], [152.0, 238.0], [154.0, 334.0], [155.0, 307.0], [164.0, 211.0], [160.0, 302.0], [162.0, 332.5], [163.0, 296.5], [167.0, 271.0], [165.0, 280.0], [166.0, 256.0], [172.0, 130.5], [169.0, 184.0], [175.0, 269.0], [173.0, 261.0], [176.0, 286.0], [191.0, 215.0], [184.0, 257.5], [185.0, 279.0], [190.0, 258.5], [187.0, 246.0], [189.0, 217.0], [197.0, 247.0], [198.0, 241.0], [192.0, 264.5], [205.0, 219.0], [202.0, 221.0], [201.0, 223.0], [207.0, 225.0], [204.0, 196.0], [214.0, 222.5], [210.0, 199.0], [209.0, 211.0], [217.0, 199.0], [216.0, 214.0], [222.0, 167.0], [223.0, 207.0], [218.0, 215.0], [230.0, 222.0], [231.0, 196.0], [227.0, 187.0], [228.0, 217.0], [235.0, 185.0], [236.0, 175.0], [238.0, 173.0], [234.0, 189.0], [239.0, 191.5], [247.0, 167.0], [244.0, 185.0], [242.0, 198.0], [241.0, 195.0], [249.0, 208.0], [252.0, 175.0], [250.0, 140.5], [251.0, 181.0], [254.0, 183.0], [253.0, 208.0], [1.0, 398.0], [260.0, 177.0], [265.0, 181.0], [258.0, 160.0], [264.0, 187.0], [263.0, 182.0], [275.0, 183.0], [282.0, 163.0], [289.0, 178.0], [312.0, 147.5], [335.0, 159.0], [322.0, 154.5], [338.0, 160.5], [368.0, 123.5], [446.0, 90.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 446.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 87.0, "minX": 1.0, "maxY": 615.0, "series": [{"data": [[79.0, 603.0], [81.0, 615.0], [87.0, 549.0], [88.0, 564.5], [90.0, 567.0], [97.0, 473.0], [103.0, 474.0], [104.0, 222.0], [107.0, 450.0], [109.0, 380.0], [115.0, 417.0], [112.0, 447.0], [114.0, 427.0], [117.0, 407.0], [133.0, 87.0], [131.0, 316.0], [141.0, 184.0], [142.0, 355.5], [138.0, 359.0], [151.0, 310.5], [144.0, 317.5], [156.0, 341.5], [152.0, 238.0], [154.0, 334.0], [155.0, 307.0], [164.0, 211.0], [160.0, 302.0], [162.0, 332.0], [163.0, 296.5], [167.0, 271.0], [165.0, 280.0], [166.0, 256.0], [172.0, 130.0], [169.0, 184.0], [175.0, 269.0], [173.0, 261.0], [176.0, 286.0], [191.0, 215.0], [184.0, 257.5], [185.0, 279.0], [190.0, 258.5], [187.0, 246.0], [189.0, 217.0], [197.0, 247.0], [198.0, 241.0], [192.0, 264.5], [205.0, 219.0], [202.0, 221.0], [201.0, 223.0], [207.0, 225.0], [204.0, 196.0], [214.0, 222.5], [210.0, 199.0], [209.0, 211.0], [217.0, 199.0], [216.0, 214.0], [222.0, 167.0], [223.0, 207.0], [218.0, 215.0], [230.0, 222.0], [231.0, 196.0], [227.0, 187.0], [228.0, 217.0], [235.0, 185.0], [236.0, 175.0], [238.0, 173.0], [234.0, 189.0], [239.0, 191.0], [247.0, 167.0], [244.0, 185.0], [242.0, 198.0], [241.0, 195.0], [249.0, 208.0], [252.0, 175.0], [250.0, 140.5], [251.0, 181.0], [254.0, 183.0], [253.0, 208.0], [1.0, 394.0], [260.0, 177.0], [265.0, 181.0], [258.0, 160.0], [264.0, 187.0], [263.0, 182.0], [275.0, 183.0], [282.0, 163.0], [289.0, 178.0], [312.0, 147.5], [335.0, 159.0], [322.0, 154.5], [338.0, 160.5], [368.0, 123.5], [446.0, 90.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 446.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 63.016666666666666, "minX": 1.796868E12, "maxY": 221.7, "series": [{"data": [[1.796868E12, 109.15], [1.79686806E12, 221.7], [1.79686812E12, 63.016666666666666]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686812E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 63.85, "minX": 1.796868E12, "maxY": 221.7, "series": [{"data": [[1.796868E12, 108.31666666666666], [1.79686806E12, 221.7], [1.79686812E12, 63.85]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686812E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 63.85, "minX": 1.796868E12, "maxY": 221.7, "series": [{"data": [[1.796868E12, 108.31666666666666], [1.79686806E12, 221.7], [1.79686812E12, 63.85]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686812E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 63.85, "minX": 1.796868E12, "maxY": 221.7, "series": [{"data": [[1.796868E12, 108.31666666666666], [1.79686806E12, 221.7], [1.79686812E12, 63.85]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686812E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

