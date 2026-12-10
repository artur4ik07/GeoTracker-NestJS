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
        data: {"result": {"minY": 33.0, "minX": 0.0, "maxY": 836.0, "series": [{"data": [[0.0, 33.0], [0.1, 51.0], [0.2, 61.0], [0.3, 65.0], [0.4, 71.0], [0.5, 78.0], [0.6, 86.0], [0.7, 94.0], [0.8, 103.0], [0.9, 108.0], [1.0, 116.0], [1.1, 123.0], [1.2, 131.0], [1.3, 139.0], [1.4, 150.0], [1.5, 155.0], [1.6, 162.0], [1.7, 165.0], [1.8, 167.0], [1.9, 169.0], [2.0, 170.0], [2.1, 172.0], [2.2, 174.0], [2.3, 175.0], [2.4, 176.0], [2.5, 177.0], [2.6, 178.0], [2.7, 179.0], [2.8, 180.0], [2.9, 181.0], [3.0, 182.0], [3.1, 182.0], [3.2, 183.0], [3.3, 184.0], [3.4, 185.0], [3.5, 185.0], [3.6, 186.0], [3.7, 186.0], [3.8, 187.0], [3.9, 187.0], [4.0, 188.0], [4.1, 188.0], [4.2, 189.0], [4.3, 189.0], [4.4, 189.0], [4.5, 190.0], [4.6, 190.0], [4.7, 190.0], [4.8, 191.0], [4.9, 191.0], [5.0, 192.0], [5.1, 192.0], [5.2, 192.0], [5.3, 192.0], [5.4, 193.0], [5.5, 193.0], [5.6, 194.0], [5.7, 194.0], [5.8, 194.0], [5.9, 194.0], [6.0, 195.0], [6.1, 195.0], [6.2, 196.0], [6.3, 196.0], [6.4, 196.0], [6.5, 196.0], [6.6, 197.0], [6.7, 197.0], [6.8, 197.0], [6.9, 197.0], [7.0, 198.0], [7.1, 198.0], [7.2, 198.0], [7.3, 199.0], [7.4, 199.0], [7.5, 199.0], [7.6, 199.0], [7.7, 199.0], [7.8, 200.0], [7.9, 200.0], [8.0, 200.0], [8.1, 201.0], [8.2, 201.0], [8.3, 201.0], [8.4, 201.0], [8.5, 202.0], [8.6, 202.0], [8.7, 202.0], [8.8, 202.0], [8.9, 202.0], [9.0, 203.0], [9.1, 203.0], [9.2, 203.0], [9.3, 203.0], [9.4, 203.0], [9.5, 203.0], [9.6, 204.0], [9.7, 204.0], [9.8, 204.0], [9.9, 204.0], [10.0, 205.0], [10.1, 205.0], [10.2, 205.0], [10.3, 205.0], [10.4, 205.0], [10.5, 205.0], [10.6, 206.0], [10.7, 206.0], [10.8, 206.0], [10.9, 206.0], [11.0, 206.0], [11.1, 206.0], [11.2, 207.0], [11.3, 207.0], [11.4, 207.0], [11.5, 207.0], [11.6, 208.0], [11.7, 208.0], [11.8, 208.0], [11.9, 208.0], [12.0, 209.0], [12.1, 209.0], [12.2, 209.0], [12.3, 209.0], [12.4, 209.0], [12.5, 210.0], [12.6, 210.0], [12.7, 210.0], [12.8, 210.0], [12.9, 210.0], [13.0, 211.0], [13.1, 211.0], [13.2, 211.0], [13.3, 211.0], [13.4, 211.0], [13.5, 211.0], [13.6, 212.0], [13.7, 212.0], [13.8, 212.0], [13.9, 212.0], [14.0, 213.0], [14.1, 213.0], [14.2, 213.0], [14.3, 213.0], [14.4, 213.0], [14.5, 213.0], [14.6, 214.0], [14.7, 214.0], [14.8, 214.0], [14.9, 214.0], [15.0, 214.0], [15.1, 214.0], [15.2, 215.0], [15.3, 215.0], [15.4, 215.0], [15.5, 215.0], [15.6, 215.0], [15.7, 215.0], [15.8, 215.0], [15.9, 216.0], [16.0, 216.0], [16.1, 216.0], [16.2, 216.0], [16.3, 216.0], [16.4, 216.0], [16.5, 217.0], [16.6, 217.0], [16.7, 217.0], [16.8, 217.0], [16.9, 217.0], [17.0, 217.0], [17.1, 217.0], [17.2, 218.0], [17.3, 218.0], [17.4, 218.0], [17.5, 218.0], [17.6, 218.0], [17.7, 218.0], [17.8, 218.0], [17.9, 219.0], [18.0, 219.0], [18.1, 219.0], [18.2, 219.0], [18.3, 219.0], [18.4, 219.0], [18.5, 219.0], [18.6, 220.0], [18.7, 220.0], [18.8, 220.0], [18.9, 220.0], [19.0, 220.0], [19.1, 220.0], [19.2, 221.0], [19.3, 221.0], [19.4, 221.0], [19.5, 221.0], [19.6, 221.0], [19.7, 221.0], [19.8, 221.0], [19.9, 222.0], [20.0, 222.0], [20.1, 222.0], [20.2, 222.0], [20.3, 222.0], [20.4, 222.0], [20.5, 222.0], [20.6, 223.0], [20.7, 223.0], [20.8, 223.0], [20.9, 223.0], [21.0, 223.0], [21.1, 223.0], [21.2, 224.0], [21.3, 224.0], [21.4, 224.0], [21.5, 224.0], [21.6, 224.0], [21.7, 224.0], [21.8, 224.0], [21.9, 224.0], [22.0, 225.0], [22.1, 225.0], [22.2, 225.0], [22.3, 225.0], [22.4, 225.0], [22.5, 225.0], [22.6, 225.0], [22.7, 225.0], [22.8, 226.0], [22.9, 226.0], [23.0, 226.0], [23.1, 226.0], [23.2, 226.0], [23.3, 226.0], [23.4, 227.0], [23.5, 227.0], [23.6, 227.0], [23.7, 227.0], [23.8, 227.0], [23.9, 227.0], [24.0, 227.0], [24.1, 228.0], [24.2, 228.0], [24.3, 228.0], [24.4, 228.0], [24.5, 228.0], [24.6, 228.0], [24.7, 228.0], [24.8, 229.0], [24.9, 229.0], [25.0, 229.0], [25.1, 229.0], [25.2, 229.0], [25.3, 229.0], [25.4, 230.0], [25.5, 230.0], [25.6, 230.0], [25.7, 230.0], [25.8, 230.0], [25.9, 230.0], [26.0, 231.0], [26.1, 231.0], [26.2, 231.0], [26.3, 231.0], [26.4, 231.0], [26.5, 231.0], [26.6, 232.0], [26.7, 232.0], [26.8, 232.0], [26.9, 232.0], [27.0, 232.0], [27.1, 233.0], [27.2, 233.0], [27.3, 233.0], [27.4, 233.0], [27.5, 233.0], [27.6, 233.0], [27.7, 233.0], [27.8, 234.0], [27.9, 234.0], [28.0, 234.0], [28.1, 234.0], [28.2, 234.0], [28.3, 234.0], [28.4, 234.0], [28.5, 235.0], [28.6, 235.0], [28.7, 235.0], [28.8, 235.0], [28.9, 235.0], [29.0, 235.0], [29.1, 236.0], [29.2, 236.0], [29.3, 236.0], [29.4, 236.0], [29.5, 236.0], [29.6, 237.0], [29.7, 237.0], [29.8, 237.0], [29.9, 237.0], [30.0, 237.0], [30.1, 237.0], [30.2, 237.0], [30.3, 238.0], [30.4, 238.0], [30.5, 238.0], [30.6, 238.0], [30.7, 238.0], [30.8, 238.0], [30.9, 239.0], [31.0, 239.0], [31.1, 239.0], [31.2, 239.0], [31.3, 239.0], [31.4, 239.0], [31.5, 239.0], [31.6, 240.0], [31.7, 240.0], [31.8, 240.0], [31.9, 240.0], [32.0, 240.0], [32.1, 240.0], [32.2, 241.0], [32.3, 241.0], [32.4, 241.0], [32.5, 241.0], [32.6, 241.0], [32.7, 241.0], [32.8, 242.0], [32.9, 242.0], [33.0, 242.0], [33.1, 242.0], [33.2, 242.0], [33.3, 242.0], [33.4, 243.0], [33.5, 243.0], [33.6, 243.0], [33.7, 243.0], [33.8, 243.0], [33.9, 243.0], [34.0, 243.0], [34.1, 244.0], [34.2, 244.0], [34.3, 244.0], [34.4, 244.0], [34.5, 244.0], [34.6, 244.0], [34.7, 245.0], [34.8, 245.0], [34.9, 245.0], [35.0, 245.0], [35.1, 245.0], [35.2, 245.0], [35.3, 246.0], [35.4, 246.0], [35.5, 246.0], [35.6, 246.0], [35.7, 246.0], [35.8, 246.0], [35.9, 246.0], [36.0, 247.0], [36.1, 247.0], [36.2, 247.0], [36.3, 247.0], [36.4, 247.0], [36.5, 247.0], [36.6, 248.0], [36.7, 248.0], [36.8, 248.0], [36.9, 248.0], [37.0, 248.0], [37.1, 249.0], [37.2, 249.0], [37.3, 249.0], [37.4, 249.0], [37.5, 249.0], [37.6, 249.0], [37.7, 250.0], [37.8, 250.0], [37.9, 250.0], [38.0, 250.0], [38.1, 250.0], [38.2, 250.0], [38.3, 251.0], [38.4, 251.0], [38.5, 251.0], [38.6, 251.0], [38.7, 251.0], [38.8, 251.0], [38.9, 251.0], [39.0, 252.0], [39.1, 252.0], [39.2, 252.0], [39.3, 252.0], [39.4, 252.0], [39.5, 252.0], [39.6, 253.0], [39.7, 253.0], [39.8, 253.0], [39.9, 253.0], [40.0, 253.0], [40.1, 253.0], [40.2, 253.0], [40.3, 254.0], [40.4, 254.0], [40.5, 254.0], [40.6, 254.0], [40.7, 254.0], [40.8, 254.0], [40.9, 255.0], [41.0, 255.0], [41.1, 255.0], [41.2, 255.0], [41.3, 255.0], [41.4, 255.0], [41.5, 255.0], [41.6, 256.0], [41.7, 256.0], [41.8, 256.0], [41.9, 256.0], [42.0, 256.0], [42.1, 256.0], [42.2, 257.0], [42.3, 257.0], [42.4, 257.0], [42.5, 257.0], [42.6, 257.0], [42.7, 257.0], [42.8, 257.0], [42.9, 258.0], [43.0, 258.0], [43.1, 258.0], [43.2, 258.0], [43.3, 258.0], [43.4, 258.0], [43.5, 258.0], [43.6, 259.0], [43.7, 259.0], [43.8, 259.0], [43.9, 259.0], [44.0, 259.0], [44.1, 259.0], [44.2, 260.0], [44.3, 260.0], [44.4, 260.0], [44.5, 260.0], [44.6, 260.0], [44.7, 260.0], [44.8, 261.0], [44.9, 261.0], [45.0, 261.0], [45.1, 261.0], [45.2, 261.0], [45.3, 262.0], [45.4, 262.0], [45.5, 262.0], [45.6, 262.0], [45.7, 263.0], [45.8, 263.0], [45.9, 263.0], [46.0, 263.0], [46.1, 264.0], [46.2, 264.0], [46.3, 264.0], [46.4, 264.0], [46.5, 265.0], [46.6, 265.0], [46.7, 265.0], [46.8, 265.0], [46.9, 265.0], [47.0, 266.0], [47.1, 266.0], [47.2, 266.0], [47.3, 266.0], [47.4, 266.0], [47.5, 267.0], [47.6, 267.0], [47.7, 267.0], [47.8, 267.0], [47.9, 267.0], [48.0, 267.0], [48.1, 268.0], [48.2, 268.0], [48.3, 268.0], [48.4, 268.0], [48.5, 268.0], [48.6, 268.0], [48.7, 269.0], [48.8, 269.0], [48.9, 269.0], [49.0, 269.0], [49.1, 270.0], [49.2, 270.0], [49.3, 270.0], [49.4, 270.0], [49.5, 270.0], [49.6, 271.0], [49.7, 271.0], [49.8, 271.0], [49.9, 271.0], [50.0, 271.0], [50.1, 272.0], [50.2, 272.0], [50.3, 272.0], [50.4, 272.0], [50.5, 273.0], [50.6, 273.0], [50.7, 273.0], [50.8, 273.0], [50.9, 274.0], [51.0, 274.0], [51.1, 274.0], [51.2, 274.0], [51.3, 274.0], [51.4, 275.0], [51.5, 275.0], [51.6, 275.0], [51.7, 275.0], [51.8, 276.0], [51.9, 276.0], [52.0, 276.0], [52.1, 276.0], [52.2, 277.0], [52.3, 277.0], [52.4, 277.0], [52.5, 277.0], [52.6, 277.0], [52.7, 278.0], [52.8, 278.0], [52.9, 278.0], [53.0, 278.0], [53.1, 279.0], [53.2, 279.0], [53.3, 279.0], [53.4, 279.0], [53.5, 279.0], [53.6, 280.0], [53.7, 280.0], [53.8, 280.0], [53.9, 280.0], [54.0, 280.0], [54.1, 281.0], [54.2, 281.0], [54.3, 281.0], [54.4, 281.0], [54.5, 281.0], [54.6, 282.0], [54.7, 282.0], [54.8, 282.0], [54.9, 282.0], [55.0, 282.0], [55.1, 282.0], [55.2, 283.0], [55.3, 283.0], [55.4, 283.0], [55.5, 283.0], [55.6, 284.0], [55.7, 284.0], [55.8, 284.0], [55.9, 284.0], [56.0, 284.0], [56.1, 285.0], [56.2, 285.0], [56.3, 285.0], [56.4, 285.0], [56.5, 286.0], [56.6, 286.0], [56.7, 286.0], [56.8, 286.0], [56.9, 287.0], [57.0, 287.0], [57.1, 287.0], [57.2, 287.0], [57.3, 288.0], [57.4, 288.0], [57.5, 288.0], [57.6, 289.0], [57.7, 289.0], [57.8, 289.0], [57.9, 290.0], [58.0, 290.0], [58.1, 290.0], [58.2, 291.0], [58.3, 291.0], [58.4, 292.0], [58.5, 292.0], [58.6, 292.0], [58.7, 293.0], [58.8, 293.0], [58.9, 293.0], [59.0, 293.0], [59.1, 294.0], [59.2, 294.0], [59.3, 294.0], [59.4, 295.0], [59.5, 295.0], [59.6, 295.0], [59.7, 295.0], [59.8, 296.0], [59.9, 296.0], [60.0, 296.0], [60.1, 297.0], [60.2, 297.0], [60.3, 297.0], [60.4, 298.0], [60.5, 298.0], [60.6, 298.0], [60.7, 299.0], [60.8, 299.0], [60.9, 299.0], [61.0, 300.0], [61.1, 300.0], [61.2, 300.0], [61.3, 301.0], [61.4, 301.0], [61.5, 301.0], [61.6, 302.0], [61.7, 302.0], [61.8, 303.0], [61.9, 303.0], [62.0, 304.0], [62.1, 304.0], [62.2, 305.0], [62.3, 305.0], [62.4, 306.0], [62.5, 306.0], [62.6, 306.0], [62.7, 307.0], [62.8, 307.0], [62.9, 308.0], [63.0, 308.0], [63.1, 309.0], [63.2, 309.0], [63.3, 309.0], [63.4, 310.0], [63.5, 310.0], [63.6, 311.0], [63.7, 311.0], [63.8, 312.0], [63.9, 312.0], [64.0, 312.0], [64.1, 313.0], [64.2, 313.0], [64.3, 314.0], [64.4, 314.0], [64.5, 314.0], [64.6, 315.0], [64.7, 315.0], [64.8, 316.0], [64.9, 316.0], [65.0, 317.0], [65.1, 317.0], [65.2, 318.0], [65.3, 318.0], [65.4, 318.0], [65.5, 319.0], [65.6, 319.0], [65.7, 319.0], [65.8, 320.0], [65.9, 320.0], [66.0, 321.0], [66.1, 321.0], [66.2, 322.0], [66.3, 323.0], [66.4, 323.0], [66.5, 323.0], [66.6, 324.0], [66.7, 324.0], [66.8, 324.0], [66.9, 325.0], [67.0, 325.0], [67.1, 325.0], [67.2, 326.0], [67.3, 326.0], [67.4, 327.0], [67.5, 327.0], [67.6, 328.0], [67.7, 328.0], [67.8, 329.0], [67.9, 329.0], [68.0, 329.0], [68.1, 330.0], [68.2, 330.0], [68.3, 330.0], [68.4, 331.0], [68.5, 331.0], [68.6, 332.0], [68.7, 332.0], [68.8, 333.0], [68.9, 333.0], [69.0, 333.0], [69.1, 334.0], [69.2, 334.0], [69.3, 335.0], [69.4, 336.0], [69.5, 336.0], [69.6, 337.0], [69.7, 337.0], [69.8, 338.0], [69.9, 339.0], [70.0, 340.0], [70.1, 340.0], [70.2, 341.0], [70.3, 341.0], [70.4, 342.0], [70.5, 343.0], [70.6, 343.0], [70.7, 344.0], [70.8, 345.0], [70.9, 345.0], [71.0, 346.0], [71.1, 346.0], [71.2, 347.0], [71.3, 347.0], [71.4, 348.0], [71.5, 348.0], [71.6, 349.0], [71.7, 350.0], [71.8, 350.0], [71.9, 350.0], [72.0, 351.0], [72.1, 352.0], [72.2, 353.0], [72.3, 353.0], [72.4, 354.0], [72.5, 354.0], [72.6, 355.0], [72.7, 355.0], [72.8, 356.0], [72.9, 357.0], [73.0, 357.0], [73.1, 358.0], [73.2, 358.0], [73.3, 359.0], [73.4, 360.0], [73.5, 360.0], [73.6, 361.0], [73.7, 361.0], [73.8, 362.0], [73.9, 363.0], [74.0, 363.0], [74.1, 363.0], [74.2, 364.0], [74.3, 364.0], [74.4, 365.0], [74.5, 365.0], [74.6, 366.0], [74.7, 366.0], [74.8, 367.0], [74.9, 367.0], [75.0, 368.0], [75.1, 369.0], [75.2, 369.0], [75.3, 370.0], [75.4, 370.0], [75.5, 371.0], [75.6, 371.0], [75.7, 372.0], [75.8, 373.0], [75.9, 373.0], [76.0, 373.0], [76.1, 374.0], [76.2, 374.0], [76.3, 375.0], [76.4, 375.0], [76.5, 376.0], [76.6, 376.0], [76.7, 377.0], [76.8, 377.0], [76.9, 378.0], [77.0, 379.0], [77.1, 379.0], [77.2, 380.0], [77.3, 380.0], [77.4, 381.0], [77.5, 381.0], [77.6, 382.0], [77.7, 382.0], [77.8, 383.0], [77.9, 383.0], [78.0, 384.0], [78.1, 384.0], [78.2, 385.0], [78.3, 385.0], [78.4, 386.0], [78.5, 386.0], [78.6, 387.0], [78.7, 387.0], [78.8, 387.0], [78.9, 388.0], [79.0, 389.0], [79.1, 389.0], [79.2, 390.0], [79.3, 391.0], [79.4, 391.0], [79.5, 391.0], [79.6, 392.0], [79.7, 393.0], [79.8, 393.0], [79.9, 394.0], [80.0, 395.0], [80.1, 396.0], [80.2, 396.0], [80.3, 397.0], [80.4, 397.0], [80.5, 398.0], [80.6, 398.0], [80.7, 399.0], [80.8, 400.0], [80.9, 401.0], [81.0, 401.0], [81.1, 402.0], [81.2, 403.0], [81.3, 403.0], [81.4, 404.0], [81.5, 405.0], [81.6, 405.0], [81.7, 406.0], [81.8, 407.0], [81.9, 407.0], [82.0, 408.0], [82.1, 409.0], [82.2, 409.0], [82.3, 410.0], [82.4, 411.0], [82.5, 412.0], [82.6, 413.0], [82.7, 414.0], [82.8, 414.0], [82.9, 415.0], [83.0, 416.0], [83.1, 417.0], [83.2, 418.0], [83.3, 419.0], [83.4, 420.0], [83.5, 421.0], [83.6, 421.0], [83.7, 422.0], [83.8, 423.0], [83.9, 423.0], [84.0, 425.0], [84.1, 425.0], [84.2, 426.0], [84.3, 427.0], [84.4, 428.0], [84.5, 429.0], [84.6, 431.0], [84.7, 432.0], [84.8, 433.0], [84.9, 434.0], [85.0, 436.0], [85.1, 438.0], [85.2, 439.0], [85.3, 440.0], [85.4, 441.0], [85.5, 443.0], [85.6, 445.0], [85.7, 446.0], [85.8, 447.0], [85.9, 448.0], [86.0, 450.0], [86.1, 451.0], [86.2, 452.0], [86.3, 453.0], [86.4, 454.0], [86.5, 455.0], [86.6, 456.0], [86.7, 457.0], [86.8, 458.0], [86.9, 460.0], [87.0, 461.0], [87.1, 462.0], [87.2, 464.0], [87.3, 465.0], [87.4, 467.0], [87.5, 468.0], [87.6, 470.0], [87.7, 471.0], [87.8, 473.0], [87.9, 474.0], [88.0, 475.0], [88.1, 476.0], [88.2, 477.0], [88.3, 478.0], [88.4, 479.0], [88.5, 481.0], [88.6, 481.0], [88.7, 483.0], [88.8, 484.0], [88.9, 484.0], [89.0, 485.0], [89.1, 486.0], [89.2, 487.0], [89.3, 488.0], [89.4, 489.0], [89.5, 490.0], [89.6, 491.0], [89.7, 492.0], [89.8, 493.0], [89.9, 494.0], [90.0, 495.0], [90.1, 496.0], [90.2, 497.0], [90.3, 498.0], [90.4, 499.0], [90.5, 500.0], [90.6, 500.0], [90.7, 502.0], [90.8, 503.0], [90.9, 504.0], [91.0, 505.0], [91.1, 506.0], [91.2, 507.0], [91.3, 508.0], [91.4, 509.0], [91.5, 511.0], [91.6, 512.0], [91.7, 514.0], [91.8, 515.0], [91.9, 517.0], [92.0, 517.0], [92.1, 519.0], [92.2, 520.0], [92.3, 521.0], [92.4, 523.0], [92.5, 524.0], [92.6, 525.0], [92.7, 526.0], [92.8, 527.0], [92.9, 528.0], [93.0, 529.0], [93.1, 531.0], [93.2, 532.0], [93.3, 533.0], [93.4, 535.0], [93.5, 536.0], [93.6, 538.0], [93.7, 539.0], [93.8, 540.0], [93.9, 542.0], [94.0, 543.0], [94.1, 544.0], [94.2, 545.0], [94.3, 546.0], [94.4, 547.0], [94.5, 548.0], [94.6, 549.0], [94.7, 551.0], [94.8, 552.0], [94.9, 553.0], [95.0, 554.0], [95.1, 556.0], [95.2, 557.0], [95.3, 559.0], [95.4, 560.0], [95.5, 562.0], [95.6, 563.0], [95.7, 564.0], [95.8, 566.0], [95.9, 567.0], [96.0, 568.0], [96.1, 569.0], [96.2, 570.0], [96.3, 572.0], [96.4, 573.0], [96.5, 574.0], [96.6, 576.0], [96.7, 577.0], [96.8, 579.0], [96.9, 580.0], [97.0, 582.0], [97.1, 583.0], [97.2, 585.0], [97.3, 586.0], [97.4, 588.0], [97.5, 589.0], [97.6, 591.0], [97.7, 592.0], [97.8, 594.0], [97.9, 597.0], [98.0, 598.0], [98.1, 601.0], [98.2, 603.0], [98.3, 607.0], [98.4, 609.0], [98.5, 613.0], [98.6, 615.0], [98.7, 617.0], [98.8, 620.0], [98.9, 622.0], [99.0, 624.0], [99.1, 628.0], [99.2, 635.0], [99.3, 645.0], [99.4, 650.0], [99.5, 665.0], [99.6, 676.0], [99.7, 682.0], [99.8, 687.0], [99.9, 698.0], [100.0, 836.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 9884.0, "series": [{"data": [[0.0, 143.0], [600.0, 343.0], [300.0, 3668.0], [700.0, 17.0], [400.0, 1805.0], [200.0, 9884.0], [100.0, 1290.0], [800.0, 1.0], [500.0, 1406.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 800.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 1742.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 16815.0, "series": [{"data": [[0.0, 16815.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 1742.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 47.3164092175234, "minX": 1.79685714E12, "maxY": 50.0, "series": [{"data": [[1.7968572E12, 50.0], [1.79685726E12, 48.20179372197312], [1.79685714E12, 47.3164092175234]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685726E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 70.0, "minX": 1.0, "maxY": 593.5, "series": [{"data": [[32.0, 222.17142857142858], [33.0, 200.72413793103448], [34.0, 276.45], [35.0, 280.76470588235287], [36.0, 221.7941176470588], [37.0, 226.70588235294116], [38.0, 233.54545454545456], [39.0, 249.61904761904765], [40.0, 359.15], [41.0, 418.9166666666667], [42.0, 324.03225806451616], [43.0, 268.96666666666675], [44.0, 275.77500000000003], [45.0, 246.68571428571425], [46.0, 263.0], [47.0, 372.68421052631567], [48.0, 425.4333333333334], [49.0, 339.0294117647059], [50.0, 314.9237603897961], [7.0, 283.2857142857143], [8.0, 593.5], [9.0, 156.30434782608697], [10.0, 70.0], [11.0, 159.62500000000003], [12.0, 93.80000000000001], [13.0, 73.83870967741936], [14.0, 144.33333333333331], [15.0, 175.47058823529412], [16.0, 115.82857142857142], [1.0, 234.0], [17.0, 118.625], [18.0, 210.625], [19.0, 284.1818181818182], [20.0, 288.375], [21.0, 315.6666666666667], [22.0, 159.5526315789474], [23.0, 194.36842105263156], [24.0, 183.57575757575756], [25.0, 150.45714285714283], [26.0, 164.32258064516125], [27.0, 173.45833333333331], [28.0, 285.2173913043478], [29.0, 215.65625], [30.0, 223.32000000000002], [31.0, 223.29629629629633]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.79301611251806, 309.66605593576605]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 1984.7, "minX": 1.79685714E12, "maxY": 46083.75, "series": [{"data": [[1.7968572E12, 46083.75], [1.79685726E12, 3085.7833333333333], [1.79685714E12, 36433.6]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7968572E12, 29637.0], [1.79685726E12, 1984.7], [1.79685714E12, 23430.733333333334]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685726E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 295.97907324364706, "minX": 1.79685714E12, "maxY": 323.4046594074449, "series": [{"data": [[1.7968572E12, 299.7210210210225], [1.79685726E12, 295.97907324364706], [1.79685714E12, 323.4046594074449]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685726E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 295.9760837070252, "minX": 1.79685714E12, "maxY": 323.3836414282095, "series": [{"data": [[1.7968572E12, 299.7149149149141], [1.79685726E12, 295.9760837070252], [1.79685714E12, 323.3836414282095]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685726E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79685714E12, "maxY": 1.268802228412261, "series": [{"data": [[1.7968572E12, 0.8252252252252263], [1.79685726E12, 0.0], [1.79685714E12, 1.268802228412261]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685726E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 33.0, "minX": 1.79685714E12, "maxY": 836.0, "series": [{"data": [[1.7968572E12, 739.0], [1.79685726E12, 593.0], [1.79685714E12, 836.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7968572E12, 487.89999999999964], [1.79685726E12, 466.0], [1.79685714E12, 509.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7968572E12, 614.0], [1.79685726E12, 590.3], [1.79685714E12, 672.0200000000004]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7968572E12, 545.0], [1.79685726E12, 568.5], [1.79685714E12, 565.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.7968572E12, 163.0], [1.79685726E12, 162.0], [1.79685714E12, 33.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7968572E12, 257.0], [1.79685726E12, 260.0], [1.79685714E12, 283.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685726E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 93.5, "minX": 1.0, "maxY": 601.5, "series": [{"data": [[74.0, 601.5], [81.0, 137.5], [82.0, 577.5], [85.0, 540.0], [91.0, 562.0], [88.0, 502.0], [94.0, 526.0], [93.0, 549.0], [97.0, 541.0], [96.0, 531.0], [106.0, 516.0], [104.0, 428.0], [108.0, 436.5], [109.0, 470.5], [113.0, 365.0], [115.0, 544.0], [117.0, 438.0], [120.0, 406.5], [123.0, 292.0], [126.0, 280.5], [130.0, 93.5], [129.0, 289.0], [133.0, 352.0], [131.0, 280.0], [141.0, 326.0], [138.0, 359.0], [136.0, 275.5], [143.0, 315.0], [142.0, 306.0], [149.0, 227.0], [145.0, 270.0], [150.0, 332.0], [144.0, 306.5], [147.0, 365.0], [152.0, 283.0], [159.0, 251.0], [157.0, 240.0], [160.0, 289.0], [163.0, 267.0], [166.0, 293.5], [165.0, 287.5], [164.0, 283.5], [162.0, 289.5], [169.0, 272.5], [174.0, 255.0], [175.0, 284.0], [168.0, 280.0], [172.0, 252.0], [173.0, 251.5], [176.0, 247.0], [179.0, 252.0], [180.0, 244.5], [183.0, 223.0], [177.0, 293.0], [185.0, 275.0], [186.0, 271.0], [187.0, 260.5], [188.0, 253.0], [189.0, 220.5], [190.0, 234.5], [184.0, 306.0], [195.0, 240.0], [198.0, 224.5], [193.0, 259.0], [194.0, 256.5], [196.0, 229.5], [192.0, 241.5], [203.0, 239.0], [207.0, 241.0], [201.0, 205.0], [205.0, 202.0], [211.0, 229.0], [209.0, 244.0], [229.0, 205.0], [234.0, 203.0], [1.0, 426.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 234.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 93.5, "minX": 1.0, "maxY": 601.5, "series": [{"data": [[74.0, 601.5], [81.0, 137.0], [82.0, 577.5], [85.0, 540.0], [91.0, 562.0], [88.0, 502.0], [94.0, 526.0], [93.0, 549.0], [97.0, 541.0], [96.0, 531.0], [106.0, 516.0], [104.0, 428.0], [108.0, 436.5], [109.0, 470.5], [113.0, 365.0], [115.0, 544.0], [117.0, 438.0], [120.0, 406.5], [123.0, 292.0], [126.0, 280.5], [130.0, 93.5], [129.0, 289.0], [133.0, 352.0], [131.0, 280.0], [141.0, 326.0], [138.0, 359.0], [136.0, 275.5], [143.0, 315.0], [142.0, 306.0], [149.0, 227.0], [145.0, 270.0], [150.0, 332.0], [144.0, 306.5], [147.0, 365.0], [152.0, 283.0], [159.0, 251.0], [157.0, 240.0], [160.0, 289.0], [163.0, 267.0], [166.0, 293.5], [165.0, 287.5], [164.0, 283.5], [162.0, 289.5], [169.0, 272.5], [174.0, 255.0], [175.0, 284.0], [168.0, 280.0], [172.0, 252.0], [173.0, 251.5], [176.0, 247.0], [179.0, 252.0], [180.0, 244.5], [183.0, 223.0], [177.0, 293.0], [185.0, 275.0], [186.0, 271.0], [187.0, 260.5], [188.0, 253.0], [189.0, 220.5], [190.0, 234.5], [184.0, 306.0], [195.0, 240.0], [198.0, 224.5], [193.0, 259.0], [194.0, 256.5], [196.0, 229.5], [192.0, 241.5], [203.0, 239.0], [207.0, 241.0], [201.0, 205.0], [205.0, 201.0], [211.0, 229.0], [209.0, 244.0], [229.0, 205.0], [234.0, 203.0], [1.0, 417.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 234.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 10.316666666666666, "minX": 1.79685714E12, "maxY": 166.5, "series": [{"data": [[1.7968572E12, 166.5], [1.79685726E12, 10.316666666666666], [1.79685714E12, 132.46666666666667]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685726E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 11.15, "minX": 1.79685714E12, "maxY": 166.5, "series": [{"data": [[1.7968572E12, 166.5], [1.79685726E12, 11.15], [1.79685714E12, 131.63333333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685726E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 11.15, "minX": 1.79685714E12, "maxY": 166.5, "series": [{"data": [[1.7968572E12, 166.5], [1.79685726E12, 11.15], [1.79685714E12, 131.63333333333333]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685726E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 11.15, "minX": 1.79685714E12, "maxY": 166.5, "series": [{"data": [[1.7968572E12, 166.5], [1.79685726E12, 11.15], [1.79685714E12, 131.63333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685726E12, "title": "Total Transactions Per Second"}},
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

