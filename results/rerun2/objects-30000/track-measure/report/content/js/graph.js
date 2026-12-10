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
        data: {"result": {"minY": 16.0, "minX": 0.0, "maxY": 1038.0, "series": [{"data": [[0.0, 16.0], [0.1, 24.0], [0.2, 28.0], [0.3, 30.0], [0.4, 34.0], [0.5, 37.0], [0.6, 40.0], [0.7, 42.0], [0.8, 45.0], [0.9, 49.0], [1.0, 57.0], [1.1, 66.0], [1.2, 74.0], [1.3, 79.0], [1.4, 83.0], [1.5, 85.0], [1.6, 87.0], [1.7, 89.0], [1.8, 91.0], [1.9, 94.0], [2.0, 95.0], [2.1, 97.0], [2.2, 98.0], [2.3, 100.0], [2.4, 102.0], [2.5, 104.0], [2.6, 105.0], [2.7, 107.0], [2.8, 109.0], [2.9, 110.0], [3.0, 111.0], [3.1, 113.0], [3.2, 114.0], [3.3, 116.0], [3.4, 118.0], [3.5, 120.0], [3.6, 121.0], [3.7, 122.0], [3.8, 123.0], [3.9, 125.0], [4.0, 126.0], [4.1, 127.0], [4.2, 129.0], [4.3, 130.0], [4.4, 131.0], [4.5, 132.0], [4.6, 133.0], [4.7, 134.0], [4.8, 134.0], [4.9, 135.0], [5.0, 136.0], [5.1, 137.0], [5.2, 138.0], [5.3, 140.0], [5.4, 141.0], [5.5, 143.0], [5.6, 144.0], [5.7, 145.0], [5.8, 146.0], [5.9, 147.0], [6.0, 148.0], [6.1, 149.0], [6.2, 150.0], [6.3, 151.0], [6.4, 152.0], [6.5, 153.0], [6.6, 154.0], [6.7, 155.0], [6.8, 156.0], [6.9, 156.0], [7.0, 157.0], [7.1, 157.0], [7.2, 158.0], [7.3, 159.0], [7.4, 160.0], [7.5, 161.0], [7.6, 161.0], [7.7, 162.0], [7.8, 163.0], [7.9, 163.0], [8.0, 164.0], [8.1, 165.0], [8.2, 165.0], [8.3, 166.0], [8.4, 167.0], [8.5, 168.0], [8.6, 168.0], [8.7, 169.0], [8.8, 170.0], [8.9, 170.0], [9.0, 171.0], [9.1, 172.0], [9.2, 172.0], [9.3, 173.0], [9.4, 174.0], [9.5, 174.0], [9.6, 175.0], [9.7, 176.0], [9.8, 176.0], [9.9, 177.0], [10.0, 177.0], [10.1, 177.0], [10.2, 178.0], [10.3, 178.0], [10.4, 179.0], [10.5, 180.0], [10.6, 180.0], [10.7, 181.0], [10.8, 182.0], [10.9, 182.0], [11.0, 183.0], [11.1, 183.0], [11.2, 183.0], [11.3, 184.0], [11.4, 185.0], [11.5, 185.0], [11.6, 186.0], [11.7, 186.0], [11.8, 187.0], [11.9, 187.0], [12.0, 188.0], [12.1, 188.0], [12.2, 189.0], [12.3, 189.0], [12.4, 190.0], [12.5, 190.0], [12.6, 191.0], [12.7, 191.0], [12.8, 192.0], [12.9, 192.0], [13.0, 193.0], [13.1, 193.0], [13.2, 194.0], [13.3, 194.0], [13.4, 195.0], [13.5, 196.0], [13.6, 196.0], [13.7, 197.0], [13.8, 197.0], [13.9, 198.0], [14.0, 198.0], [14.1, 199.0], [14.2, 199.0], [14.3, 200.0], [14.4, 200.0], [14.5, 201.0], [14.6, 201.0], [14.7, 202.0], [14.8, 202.0], [14.9, 203.0], [15.0, 204.0], [15.1, 204.0], [15.2, 205.0], [15.3, 206.0], [15.4, 207.0], [15.5, 207.0], [15.6, 208.0], [15.7, 208.0], [15.8, 209.0], [15.9, 209.0], [16.0, 210.0], [16.1, 210.0], [16.2, 210.0], [16.3, 211.0], [16.4, 211.0], [16.5, 212.0], [16.6, 212.0], [16.7, 213.0], [16.8, 213.0], [16.9, 213.0], [17.0, 214.0], [17.1, 214.0], [17.2, 215.0], [17.3, 215.0], [17.4, 216.0], [17.5, 216.0], [17.6, 217.0], [17.7, 217.0], [17.8, 218.0], [17.9, 218.0], [18.0, 218.0], [18.1, 219.0], [18.2, 219.0], [18.3, 219.0], [18.4, 220.0], [18.5, 220.0], [18.6, 221.0], [18.7, 221.0], [18.8, 222.0], [18.9, 222.0], [19.0, 222.0], [19.1, 223.0], [19.2, 223.0], [19.3, 224.0], [19.4, 224.0], [19.5, 224.0], [19.6, 225.0], [19.7, 225.0], [19.8, 226.0], [19.9, 226.0], [20.0, 226.0], [20.1, 227.0], [20.2, 227.0], [20.3, 227.0], [20.4, 228.0], [20.5, 228.0], [20.6, 229.0], [20.7, 229.0], [20.8, 230.0], [20.9, 230.0], [21.0, 230.0], [21.1, 231.0], [21.2, 231.0], [21.3, 231.0], [21.4, 231.0], [21.5, 232.0], [21.6, 232.0], [21.7, 232.0], [21.8, 233.0], [21.9, 233.0], [22.0, 234.0], [22.1, 234.0], [22.2, 234.0], [22.3, 235.0], [22.4, 235.0], [22.5, 235.0], [22.6, 236.0], [22.7, 236.0], [22.8, 237.0], [22.9, 237.0], [23.0, 237.0], [23.1, 238.0], [23.2, 238.0], [23.3, 238.0], [23.4, 239.0], [23.5, 239.0], [23.6, 240.0], [23.7, 240.0], [23.8, 240.0], [23.9, 241.0], [24.0, 241.0], [24.1, 241.0], [24.2, 242.0], [24.3, 242.0], [24.4, 243.0], [24.5, 243.0], [24.6, 243.0], [24.7, 244.0], [24.8, 244.0], [24.9, 245.0], [25.0, 245.0], [25.1, 245.0], [25.2, 246.0], [25.3, 246.0], [25.4, 247.0], [25.5, 247.0], [25.6, 247.0], [25.7, 248.0], [25.8, 248.0], [25.9, 248.0], [26.0, 248.0], [26.1, 249.0], [26.2, 249.0], [26.3, 249.0], [26.4, 250.0], [26.5, 250.0], [26.6, 250.0], [26.7, 251.0], [26.8, 251.0], [26.9, 251.0], [27.0, 251.0], [27.1, 252.0], [27.2, 252.0], [27.3, 252.0], [27.4, 253.0], [27.5, 253.0], [27.6, 253.0], [27.7, 253.0], [27.8, 254.0], [27.9, 254.0], [28.0, 255.0], [28.1, 255.0], [28.2, 255.0], [28.3, 255.0], [28.4, 256.0], [28.5, 256.0], [28.6, 256.0], [28.7, 257.0], [28.8, 257.0], [28.9, 257.0], [29.0, 257.0], [29.1, 258.0], [29.2, 258.0], [29.3, 258.0], [29.4, 259.0], [29.5, 259.0], [29.6, 259.0], [29.7, 260.0], [29.8, 260.0], [29.9, 260.0], [30.0, 260.0], [30.1, 261.0], [30.2, 261.0], [30.3, 262.0], [30.4, 262.0], [30.5, 262.0], [30.6, 262.0], [30.7, 263.0], [30.8, 263.0], [30.9, 263.0], [31.0, 264.0], [31.1, 264.0], [31.2, 264.0], [31.3, 265.0], [31.4, 265.0], [31.5, 265.0], [31.6, 265.0], [31.7, 266.0], [31.8, 266.0], [31.9, 266.0], [32.0, 267.0], [32.1, 267.0], [32.2, 268.0], [32.3, 268.0], [32.4, 268.0], [32.5, 269.0], [32.6, 269.0], [32.7, 269.0], [32.8, 269.0], [32.9, 270.0], [33.0, 270.0], [33.1, 270.0], [33.2, 270.0], [33.3, 271.0], [33.4, 271.0], [33.5, 271.0], [33.6, 271.0], [33.7, 272.0], [33.8, 272.0], [33.9, 272.0], [34.0, 273.0], [34.1, 273.0], [34.2, 273.0], [34.3, 273.0], [34.4, 274.0], [34.5, 274.0], [34.6, 274.0], [34.7, 274.0], [34.8, 274.0], [34.9, 275.0], [35.0, 275.0], [35.1, 275.0], [35.2, 275.0], [35.3, 275.0], [35.4, 276.0], [35.5, 276.0], [35.6, 276.0], [35.7, 276.0], [35.8, 277.0], [35.9, 277.0], [36.0, 277.0], [36.1, 277.0], [36.2, 278.0], [36.3, 278.0], [36.4, 278.0], [36.5, 279.0], [36.6, 279.0], [36.7, 279.0], [36.8, 280.0], [36.9, 280.0], [37.0, 280.0], [37.1, 280.0], [37.2, 281.0], [37.3, 281.0], [37.4, 281.0], [37.5, 281.0], [37.6, 282.0], [37.7, 282.0], [37.8, 282.0], [37.9, 282.0], [38.0, 283.0], [38.1, 283.0], [38.2, 283.0], [38.3, 283.0], [38.4, 284.0], [38.5, 284.0], [38.6, 284.0], [38.7, 284.0], [38.8, 285.0], [38.9, 285.0], [39.0, 285.0], [39.1, 285.0], [39.2, 286.0], [39.3, 286.0], [39.4, 286.0], [39.5, 286.0], [39.6, 287.0], [39.7, 287.0], [39.8, 287.0], [39.9, 288.0], [40.0, 288.0], [40.1, 288.0], [40.2, 288.0], [40.3, 289.0], [40.4, 289.0], [40.5, 289.0], [40.6, 289.0], [40.7, 290.0], [40.8, 290.0], [40.9, 290.0], [41.0, 290.0], [41.1, 291.0], [41.2, 291.0], [41.3, 291.0], [41.4, 291.0], [41.5, 292.0], [41.6, 292.0], [41.7, 292.0], [41.8, 292.0], [41.9, 293.0], [42.0, 293.0], [42.1, 293.0], [42.2, 293.0], [42.3, 294.0], [42.4, 294.0], [42.5, 294.0], [42.6, 294.0], [42.7, 295.0], [42.8, 295.0], [42.9, 295.0], [43.0, 295.0], [43.1, 296.0], [43.2, 296.0], [43.3, 296.0], [43.4, 296.0], [43.5, 297.0], [43.6, 297.0], [43.7, 297.0], [43.8, 298.0], [43.9, 298.0], [44.0, 298.0], [44.1, 298.0], [44.2, 299.0], [44.3, 299.0], [44.4, 299.0], [44.5, 299.0], [44.6, 300.0], [44.7, 300.0], [44.8, 300.0], [44.9, 300.0], [45.0, 301.0], [45.1, 301.0], [45.2, 301.0], [45.3, 302.0], [45.4, 302.0], [45.5, 302.0], [45.6, 303.0], [45.7, 303.0], [45.8, 303.0], [45.9, 304.0], [46.0, 304.0], [46.1, 304.0], [46.2, 304.0], [46.3, 305.0], [46.4, 305.0], [46.5, 305.0], [46.6, 305.0], [46.7, 305.0], [46.8, 306.0], [46.9, 306.0], [47.0, 306.0], [47.1, 306.0], [47.2, 307.0], [47.3, 307.0], [47.4, 307.0], [47.5, 307.0], [47.6, 308.0], [47.7, 308.0], [47.8, 308.0], [47.9, 308.0], [48.0, 309.0], [48.1, 309.0], [48.2, 309.0], [48.3, 309.0], [48.4, 310.0], [48.5, 310.0], [48.6, 310.0], [48.7, 310.0], [48.8, 310.0], [48.9, 311.0], [49.0, 311.0], [49.1, 311.0], [49.2, 312.0], [49.3, 312.0], [49.4, 312.0], [49.5, 312.0], [49.6, 313.0], [49.7, 313.0], [49.8, 313.0], [49.9, 313.0], [50.0, 314.0], [50.1, 314.0], [50.2, 314.0], [50.3, 315.0], [50.4, 315.0], [50.5, 315.0], [50.6, 316.0], [50.7, 316.0], [50.8, 316.0], [50.9, 316.0], [51.0, 317.0], [51.1, 317.0], [51.2, 317.0], [51.3, 317.0], [51.4, 318.0], [51.5, 318.0], [51.6, 318.0], [51.7, 319.0], [51.8, 319.0], [51.9, 319.0], [52.0, 319.0], [52.1, 320.0], [52.2, 320.0], [52.3, 320.0], [52.4, 320.0], [52.5, 321.0], [52.6, 321.0], [52.7, 321.0], [52.8, 322.0], [52.9, 322.0], [53.0, 322.0], [53.1, 322.0], [53.2, 323.0], [53.3, 323.0], [53.4, 323.0], [53.5, 323.0], [53.6, 324.0], [53.7, 324.0], [53.8, 324.0], [53.9, 324.0], [54.0, 325.0], [54.1, 325.0], [54.2, 325.0], [54.3, 326.0], [54.4, 326.0], [54.5, 326.0], [54.6, 326.0], [54.7, 327.0], [54.8, 327.0], [54.9, 327.0], [55.0, 327.0], [55.1, 328.0], [55.2, 328.0], [55.3, 328.0], [55.4, 329.0], [55.5, 329.0], [55.6, 329.0], [55.7, 330.0], [55.8, 330.0], [55.9, 330.0], [56.0, 330.0], [56.1, 330.0], [56.2, 331.0], [56.3, 331.0], [56.4, 331.0], [56.5, 332.0], [56.6, 332.0], [56.7, 332.0], [56.8, 332.0], [56.9, 333.0], [57.0, 333.0], [57.1, 333.0], [57.2, 333.0], [57.3, 334.0], [57.4, 334.0], [57.5, 334.0], [57.6, 334.0], [57.7, 335.0], [57.8, 335.0], [57.9, 335.0], [58.0, 336.0], [58.1, 336.0], [58.2, 336.0], [58.3, 337.0], [58.4, 337.0], [58.5, 337.0], [58.6, 338.0], [58.7, 338.0], [58.8, 338.0], [58.9, 339.0], [59.0, 339.0], [59.1, 339.0], [59.2, 339.0], [59.3, 340.0], [59.4, 340.0], [59.5, 340.0], [59.6, 341.0], [59.7, 341.0], [59.8, 341.0], [59.9, 341.0], [60.0, 342.0], [60.1, 342.0], [60.2, 342.0], [60.3, 343.0], [60.4, 343.0], [60.5, 343.0], [60.6, 344.0], [60.7, 344.0], [60.8, 344.0], [60.9, 345.0], [61.0, 345.0], [61.1, 345.0], [61.2, 346.0], [61.3, 346.0], [61.4, 347.0], [61.5, 347.0], [61.6, 347.0], [61.7, 348.0], [61.8, 348.0], [61.9, 348.0], [62.0, 348.0], [62.1, 349.0], [62.2, 349.0], [62.3, 350.0], [62.4, 350.0], [62.5, 350.0], [62.6, 351.0], [62.7, 351.0], [62.8, 351.0], [62.9, 351.0], [63.0, 352.0], [63.1, 352.0], [63.2, 352.0], [63.3, 353.0], [63.4, 353.0], [63.5, 353.0], [63.6, 354.0], [63.7, 354.0], [63.8, 354.0], [63.9, 355.0], [64.0, 355.0], [64.1, 355.0], [64.2, 356.0], [64.3, 356.0], [64.4, 356.0], [64.5, 356.0], [64.6, 357.0], [64.7, 357.0], [64.8, 357.0], [64.9, 358.0], [65.0, 358.0], [65.1, 358.0], [65.2, 359.0], [65.3, 359.0], [65.4, 360.0], [65.5, 360.0], [65.6, 360.0], [65.7, 361.0], [65.8, 361.0], [65.9, 362.0], [66.0, 362.0], [66.1, 363.0], [66.2, 363.0], [66.3, 363.0], [66.4, 364.0], [66.5, 364.0], [66.6, 365.0], [66.7, 365.0], [66.8, 365.0], [66.9, 366.0], [67.0, 366.0], [67.1, 367.0], [67.2, 367.0], [67.3, 367.0], [67.4, 368.0], [67.5, 368.0], [67.6, 369.0], [67.7, 369.0], [67.8, 369.0], [67.9, 370.0], [68.0, 370.0], [68.1, 370.0], [68.2, 371.0], [68.3, 371.0], [68.4, 372.0], [68.5, 372.0], [68.6, 373.0], [68.7, 373.0], [68.8, 373.0], [68.9, 373.0], [69.0, 374.0], [69.1, 374.0], [69.2, 375.0], [69.3, 375.0], [69.4, 375.0], [69.5, 376.0], [69.6, 376.0], [69.7, 377.0], [69.8, 377.0], [69.9, 378.0], [70.0, 378.0], [70.1, 378.0], [70.2, 379.0], [70.3, 379.0], [70.4, 380.0], [70.5, 380.0], [70.6, 381.0], [70.7, 381.0], [70.8, 381.0], [70.9, 382.0], [71.0, 382.0], [71.1, 383.0], [71.2, 383.0], [71.3, 384.0], [71.4, 384.0], [71.5, 385.0], [71.6, 385.0], [71.7, 386.0], [71.8, 386.0], [71.9, 386.0], [72.0, 387.0], [72.1, 387.0], [72.2, 388.0], [72.3, 388.0], [72.4, 388.0], [72.5, 389.0], [72.6, 389.0], [72.7, 390.0], [72.8, 390.0], [72.9, 391.0], [73.0, 391.0], [73.1, 392.0], [73.2, 392.0], [73.3, 393.0], [73.4, 394.0], [73.5, 394.0], [73.6, 395.0], [73.7, 395.0], [73.8, 395.0], [73.9, 396.0], [74.0, 396.0], [74.1, 397.0], [74.2, 397.0], [74.3, 398.0], [74.4, 398.0], [74.5, 399.0], [74.6, 399.0], [74.7, 399.0], [74.8, 400.0], [74.9, 400.0], [75.0, 401.0], [75.1, 401.0], [75.2, 402.0], [75.3, 403.0], [75.4, 403.0], [75.5, 403.0], [75.6, 404.0], [75.7, 404.0], [75.8, 405.0], [75.9, 406.0], [76.0, 406.0], [76.1, 407.0], [76.2, 407.0], [76.3, 408.0], [76.4, 409.0], [76.5, 409.0], [76.6, 410.0], [76.7, 411.0], [76.8, 411.0], [76.9, 412.0], [77.0, 412.0], [77.1, 413.0], [77.2, 413.0], [77.3, 414.0], [77.4, 414.0], [77.5, 415.0], [77.6, 415.0], [77.7, 416.0], [77.8, 416.0], [77.9, 417.0], [78.0, 417.0], [78.1, 418.0], [78.2, 418.0], [78.3, 419.0], [78.4, 419.0], [78.5, 419.0], [78.6, 420.0], [78.7, 420.0], [78.8, 421.0], [78.9, 421.0], [79.0, 422.0], [79.1, 422.0], [79.2, 422.0], [79.3, 423.0], [79.4, 423.0], [79.5, 424.0], [79.6, 424.0], [79.7, 425.0], [79.8, 425.0], [79.9, 426.0], [80.0, 426.0], [80.1, 427.0], [80.2, 427.0], [80.3, 427.0], [80.4, 428.0], [80.5, 428.0], [80.6, 429.0], [80.7, 429.0], [80.8, 430.0], [80.9, 430.0], [81.0, 431.0], [81.1, 431.0], [81.2, 432.0], [81.3, 432.0], [81.4, 433.0], [81.5, 433.0], [81.6, 434.0], [81.7, 434.0], [81.8, 435.0], [81.9, 435.0], [82.0, 436.0], [82.1, 436.0], [82.2, 436.0], [82.3, 437.0], [82.4, 438.0], [82.5, 438.0], [82.6, 439.0], [82.7, 439.0], [82.8, 440.0], [82.9, 440.0], [83.0, 441.0], [83.1, 442.0], [83.2, 442.0], [83.3, 442.0], [83.4, 443.0], [83.5, 443.0], [83.6, 444.0], [83.7, 444.0], [83.8, 445.0], [83.9, 445.0], [84.0, 446.0], [84.1, 446.0], [84.2, 447.0], [84.3, 447.0], [84.4, 448.0], [84.5, 448.0], [84.6, 449.0], [84.7, 449.0], [84.8, 450.0], [84.9, 450.0], [85.0, 450.0], [85.1, 451.0], [85.2, 451.0], [85.3, 452.0], [85.4, 452.0], [85.5, 453.0], [85.6, 453.0], [85.7, 454.0], [85.8, 454.0], [85.9, 455.0], [86.0, 456.0], [86.1, 456.0], [86.2, 457.0], [86.3, 457.0], [86.4, 458.0], [86.5, 458.0], [86.6, 459.0], [86.7, 459.0], [86.8, 460.0], [86.9, 461.0], [87.0, 462.0], [87.1, 463.0], [87.2, 463.0], [87.3, 464.0], [87.4, 465.0], [87.5, 466.0], [87.6, 467.0], [87.7, 468.0], [87.8, 468.0], [87.9, 469.0], [88.0, 470.0], [88.1, 471.0], [88.2, 471.0], [88.3, 472.0], [88.4, 473.0], [88.5, 473.0], [88.6, 474.0], [88.7, 475.0], [88.8, 476.0], [88.9, 476.0], [89.0, 477.0], [89.1, 477.0], [89.2, 478.0], [89.3, 479.0], [89.4, 481.0], [89.5, 482.0], [89.6, 483.0], [89.7, 484.0], [89.8, 485.0], [89.9, 486.0], [90.0, 486.0], [90.1, 488.0], [90.2, 489.0], [90.3, 490.0], [90.4, 490.0], [90.5, 491.0], [90.6, 492.0], [90.7, 494.0], [90.8, 495.0], [90.9, 496.0], [91.0, 497.0], [91.1, 498.0], [91.2, 499.0], [91.3, 500.0], [91.4, 502.0], [91.5, 504.0], [91.6, 506.0], [91.7, 507.0], [91.8, 508.0], [91.9, 509.0], [92.0, 510.0], [92.1, 512.0], [92.2, 513.0], [92.3, 514.0], [92.4, 515.0], [92.5, 516.0], [92.6, 517.0], [92.7, 519.0], [92.8, 521.0], [92.9, 522.0], [93.0, 523.0], [93.1, 524.0], [93.2, 525.0], [93.3, 526.0], [93.4, 528.0], [93.5, 529.0], [93.6, 530.0], [93.7, 531.0], [93.8, 533.0], [93.9, 535.0], [94.0, 535.0], [94.1, 536.0], [94.2, 538.0], [94.3, 539.0], [94.4, 540.0], [94.5, 542.0], [94.6, 543.0], [94.7, 545.0], [94.8, 547.0], [94.9, 549.0], [95.0, 551.0], [95.1, 553.0], [95.2, 555.0], [95.3, 558.0], [95.4, 561.0], [95.5, 563.0], [95.6, 566.0], [95.7, 570.0], [95.8, 575.0], [95.9, 578.0], [96.0, 580.0], [96.1, 582.0], [96.2, 584.0], [96.3, 586.0], [96.4, 589.0], [96.5, 593.0], [96.6, 597.0], [96.7, 600.0], [96.8, 603.0], [96.9, 607.0], [97.0, 611.0], [97.1, 614.0], [97.2, 617.0], [97.3, 621.0], [97.4, 625.0], [97.5, 629.0], [97.6, 631.0], [97.7, 634.0], [97.8, 638.0], [97.9, 643.0], [98.0, 649.0], [98.1, 654.0], [98.2, 661.0], [98.3, 667.0], [98.4, 672.0], [98.5, 676.0], [98.6, 680.0], [98.7, 684.0], [98.8, 688.0], [98.9, 696.0], [99.0, 703.0], [99.1, 711.0], [99.2, 721.0], [99.3, 728.0], [99.4, 736.0], [99.5, 749.0], [99.6, 764.0], [99.7, 791.0], [99.8, 840.0], [99.9, 870.0], [100.0, 1038.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 2.0, "minX": 0.0, "maxY": 5334.0, "series": [{"data": [[0.0, 400.0], [300.0, 5305.0], [600.0, 403.0], [700.0, 133.0], [400.0, 2907.0], [200.0, 5334.0], [100.0, 2104.0], [800.0, 39.0], [900.0, 10.0], [500.0, 952.0], [1000.0, 2.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1000.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 1528.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 16061.0, "series": [{"data": [[0.0, 16061.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 1528.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 28.824915824915813, "minX": 1.79686524E12, "maxY": 50.0, "series": [{"data": [[1.7968653E12, 50.0], [1.79686536E12, 49.84716157205238], [1.79686524E12, 28.824915824915813]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686536E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 41.1875, "minX": 1.0, "maxY": 538.0, "series": [{"data": [[2.0, 510.0], [3.0, 506.0], [4.0, 508.0], [5.0, 511.0], [6.0, 514.0], [7.0, 379.99999999999994], [8.0, 41.1875], [9.0, 48.846153846153854], [10.0, 48.562499999999986], [11.0, 106.61904761904765], [12.0, 70.30232558139535], [13.0, 106.04166666666666], [14.0, 122.35714285714288], [15.0, 110.50000000000003], [16.0, 150.6875], [17.0, 242.64705882352942], [18.0, 152.3939393939394], [19.0, 115.56756756756758], [20.0, 101.47619047619047], [21.0, 138.46428571428572], [22.0, 128.78048780487802], [23.0, 179.08695652173907], [24.0, 228.1428571428571], [25.0, 184.5483870967742], [26.0, 181.39285714285717], [27.0, 338.0], [28.0, 439.64285714285717], [29.0, 490.63636363636374], [30.0, 465.31249999999994], [31.0, 289.68571428571425], [32.0, 217.39130434782606], [33.0, 328.2380952380952], [34.0, 266.3548387096773], [35.0, 246.30769230769232], [36.0, 329.69230769230774], [37.0, 409.13043478260863], [38.0, 351.87500000000006], [39.0, 311.1304347826087], [40.0, 330.4285714285714], [41.0, 320.0], [42.0, 340.74074074074076], [43.0, 354.72222222222223], [44.0, 376.11538461538464], [45.0, 385.7499999999999], [46.0, 355.04347826086956], [47.0, 362.76923076923083], [48.0, 334.8823529411765], [49.0, 346.83333333333337], [50.0, 334.40771098967866], [1.0, 538.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.500142134288566, 327.2263914946837]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 3465.0, "minX": 1.79686524E12, "maxY": 1144507.0166666666, "series": [{"data": [[1.7968653E12, 1144507.0166666666], [1.79686536E12, 1093887.75], [1.79686524E12, 162134.5]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7968653E12, 24459.166666666668], [1.79686536E12, 23377.083333333332], [1.79686524E12, 3465.0]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686536E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 251.24579124579128, "minX": 1.79686524E12, "maxY": 358.50047698545137, "series": [{"data": [[1.7968653E12, 358.50047698545137], [1.79686536E12, 305.76668746101103], [1.79686524E12, 251.24579124579128]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686536E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 251.20286195286198, "minX": 1.79686524E12, "maxY": 358.4854519437148, "series": [{"data": [[1.7968653E12, 358.4854519437148], [1.79686536E12, 305.75982532750913], [1.79686524E12, 251.20286195286198]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686536E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79686524E12, "maxY": 9.159090909090905, "series": [{"data": [[1.7968653E12, 1.331981874552829], [1.79686536E12, 0.0], [1.79686524E12, 9.159090909090905]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686536E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 16.0, "minX": 1.79686524E12, "maxY": 1038.0, "series": [{"data": [[1.7968653E12, 905.0], [1.79686536E12, 754.0], [1.79686524E12, 1038.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7968653E12, 506.0], [1.79686536E12, 467.0], [1.79686524E12, 466.10000000000014]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7968653E12, 722.2599999999984], [1.79686536E12, 673.0], [1.79686524E12, 894.4399999999996]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7968653E12, 571.0], [1.79686536E12, 528.0], [1.79686524E12, 626.55]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.7968653E12, 80.0], [1.79686536E12, 83.0], [1.79686524E12, 16.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7968653E12, 339.0], [1.79686536E12, 283.0], [1.79686524E12, 224.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686536E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 103.0, "minX": 7.0, "maxY": 645.0, "series": [{"data": [[7.0, 444.0], [21.0, 508.0], [72.0, 388.0], [78.0, 627.0], [77.0, 645.0], [87.0, 590.0], [86.0, 513.0], [88.0, 633.0], [93.0, 347.0], [97.0, 509.0], [99.0, 534.0], [96.0, 523.5], [98.0, 400.0], [101.0, 486.0], [107.0, 293.0], [108.0, 388.5], [113.0, 167.0], [112.0, 394.0], [115.0, 417.0], [114.0, 430.5], [117.0, 103.0], [118.0, 354.0], [116.0, 419.0], [119.0, 421.0], [122.0, 311.5], [120.0, 381.5], [127.0, 362.0], [126.0, 396.0], [124.0, 375.0], [125.0, 376.0], [132.0, 367.0], [135.0, 346.5], [128.0, 344.0], [129.0, 373.0], [130.0, 357.5], [134.0, 405.5], [140.0, 347.0], [137.0, 423.0], [141.0, 342.0], [142.0, 339.0], [139.0, 420.0], [146.0, 284.5], [148.0, 384.5], [151.0, 316.5], [145.0, 364.5], [150.0, 281.5], [157.0, 299.0], [154.0, 330.0], [152.0, 315.0], [156.0, 290.0], [153.0, 300.0], [159.0, 278.0], [155.0, 291.0], [167.0, 226.0], [164.0, 274.0], [162.0, 263.5], [166.0, 289.0], [161.0, 295.0], [165.0, 307.0], [163.0, 301.0], [172.0, 317.0], [174.0, 322.5], [169.0, 299.0], [175.0, 263.0], [176.0, 270.0], [182.0, 252.0], [181.0, 292.0], [179.0, 257.5], [185.0, 231.0], [187.0, 287.0], [184.0, 302.5], [195.0, 227.0], [201.0, 222.0], [200.0, 287.0], [206.0, 212.0], [209.0, 248.0], [212.0, 207.0], [211.0, 268.0], [218.0, 196.5], [220.0, 227.0], [219.0, 194.0], [236.0, 184.5], [235.0, 244.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 236.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 103.0, "minX": 7.0, "maxY": 645.0, "series": [{"data": [[7.0, 444.0], [21.0, 508.0], [72.0, 387.5], [78.0, 627.0], [77.0, 645.0], [87.0, 590.0], [86.0, 513.0], [88.0, 633.0], [93.0, 347.0], [97.0, 509.0], [99.0, 534.0], [96.0, 523.5], [98.0, 400.0], [101.0, 486.0], [107.0, 293.0], [108.0, 388.5], [113.0, 167.0], [112.0, 394.0], [115.0, 417.0], [114.0, 430.5], [117.0, 103.0], [118.0, 354.0], [116.0, 419.0], [119.0, 421.0], [122.0, 311.5], [120.0, 381.5], [127.0, 362.0], [126.0, 396.0], [124.0, 375.0], [125.0, 376.0], [132.0, 366.0], [135.0, 346.5], [128.0, 344.0], [129.0, 373.0], [130.0, 357.5], [134.0, 405.5], [140.0, 347.0], [137.0, 423.0], [141.0, 342.0], [142.0, 339.0], [139.0, 420.0], [146.0, 284.5], [148.0, 384.5], [151.0, 316.5], [145.0, 364.5], [150.0, 281.5], [157.0, 298.0], [154.0, 330.0], [152.0, 315.0], [156.0, 290.0], [153.0, 300.0], [159.0, 278.0], [155.0, 291.0], [167.0, 226.0], [164.0, 274.0], [162.0, 263.5], [166.0, 289.0], [161.0, 295.0], [165.0, 307.0], [163.0, 301.0], [172.0, 317.0], [174.0, 322.5], [169.0, 299.0], [175.0, 263.0], [176.0, 270.0], [182.0, 252.0], [181.0, 292.0], [179.0, 257.5], [185.0, 230.0], [187.0, 287.0], [184.0, 302.5], [195.0, 227.0], [201.0, 222.0], [200.0, 287.0], [206.0, 212.0], [209.0, 248.0], [212.0, 207.0], [211.0, 268.0], [218.0, 196.5], [220.0, 227.0], [219.0, 194.0], [236.0, 184.5], [235.0, 244.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 236.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 20.616666666666667, "minX": 1.79686524E12, "maxY": 139.78333333333333, "series": [{"data": [[1.7968653E12, 139.78333333333333], [1.79686536E12, 132.75], [1.79686524E12, 20.616666666666667]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686536E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 19.8, "minX": 1.79686524E12, "maxY": 139.76666666666668, "series": [{"data": [[1.7968653E12, 139.76666666666668], [1.79686536E12, 133.58333333333334], [1.79686524E12, 19.8]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686536E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 19.8, "minX": 1.79686524E12, "maxY": 139.76666666666668, "series": [{"data": [[1.7968653E12, 139.76666666666668], [1.79686536E12, 133.58333333333334], [1.79686524E12, 19.8]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686536E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 19.8, "minX": 1.79686524E12, "maxY": 139.76666666666668, "series": [{"data": [[1.7968653E12, 139.76666666666668], [1.79686536E12, 133.58333333333334], [1.79686524E12, 19.8]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686536E12, "title": "Total Transactions Per Second"}},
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

