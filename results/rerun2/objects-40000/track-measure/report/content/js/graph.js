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
        data: {"result": {"minY": 23.0, "minX": 0.0, "maxY": 960.0, "series": [{"data": [[0.0, 23.0], [0.1, 41.0], [0.2, 51.0], [0.3, 60.0], [0.4, 68.0], [0.5, 74.0], [0.6, 80.0], [0.7, 83.0], [0.8, 85.0], [0.9, 86.0], [1.0, 88.0], [1.1, 90.0], [1.2, 92.0], [1.3, 94.0], [1.4, 96.0], [1.5, 99.0], [1.6, 100.0], [1.7, 103.0], [1.8, 106.0], [1.9, 108.0], [2.0, 110.0], [2.1, 111.0], [2.2, 113.0], [2.3, 115.0], [2.4, 116.0], [2.5, 119.0], [2.6, 121.0], [2.7, 122.0], [2.8, 124.0], [2.9, 126.0], [3.0, 128.0], [3.1, 130.0], [3.2, 131.0], [3.3, 133.0], [3.4, 134.0], [3.5, 135.0], [3.6, 136.0], [3.7, 137.0], [3.8, 138.0], [3.9, 139.0], [4.0, 141.0], [4.1, 141.0], [4.2, 142.0], [4.3, 143.0], [4.4, 145.0], [4.5, 146.0], [4.6, 146.0], [4.7, 147.0], [4.8, 149.0], [4.9, 150.0], [5.0, 151.0], [5.1, 152.0], [5.2, 153.0], [5.3, 154.0], [5.4, 155.0], [5.5, 156.0], [5.6, 158.0], [5.7, 159.0], [5.8, 160.0], [5.9, 161.0], [6.0, 162.0], [6.1, 163.0], [6.2, 164.0], [6.3, 165.0], [6.4, 166.0], [6.5, 167.0], [6.6, 168.0], [6.7, 169.0], [6.8, 170.0], [6.9, 171.0], [7.0, 172.0], [7.1, 173.0], [7.2, 173.0], [7.3, 174.0], [7.4, 175.0], [7.5, 176.0], [7.6, 177.0], [7.7, 178.0], [7.8, 178.0], [7.9, 179.0], [8.0, 180.0], [8.1, 180.0], [8.2, 181.0], [8.3, 181.0], [8.4, 182.0], [8.5, 183.0], [8.6, 183.0], [8.7, 185.0], [8.8, 185.0], [8.9, 186.0], [9.0, 188.0], [9.1, 189.0], [9.2, 189.0], [9.3, 191.0], [9.4, 192.0], [9.5, 193.0], [9.6, 193.0], [9.7, 194.0], [9.8, 195.0], [9.9, 196.0], [10.0, 197.0], [10.1, 198.0], [10.2, 199.0], [10.3, 200.0], [10.4, 200.0], [10.5, 201.0], [10.6, 202.0], [10.7, 202.0], [10.8, 203.0], [10.9, 204.0], [11.0, 205.0], [11.1, 206.0], [11.2, 207.0], [11.3, 208.0], [11.4, 208.0], [11.5, 209.0], [11.6, 210.0], [11.7, 210.0], [11.8, 211.0], [11.9, 211.0], [12.0, 211.0], [12.1, 212.0], [12.2, 213.0], [12.3, 213.0], [12.4, 214.0], [12.5, 215.0], [12.6, 215.0], [12.7, 216.0], [12.8, 216.0], [12.9, 217.0], [13.0, 218.0], [13.1, 218.0], [13.2, 219.0], [13.3, 220.0], [13.4, 221.0], [13.5, 221.0], [13.6, 222.0], [13.7, 222.0], [13.8, 223.0], [13.9, 224.0], [14.0, 224.0], [14.1, 225.0], [14.2, 225.0], [14.3, 226.0], [14.4, 227.0], [14.5, 227.0], [14.6, 227.0], [14.7, 228.0], [14.8, 229.0], [14.9, 229.0], [15.0, 229.0], [15.1, 230.0], [15.2, 231.0], [15.3, 231.0], [15.4, 232.0], [15.5, 232.0], [15.6, 233.0], [15.7, 233.0], [15.8, 234.0], [15.9, 234.0], [16.0, 235.0], [16.1, 235.0], [16.2, 236.0], [16.3, 236.0], [16.4, 237.0], [16.5, 237.0], [16.6, 237.0], [16.7, 238.0], [16.8, 238.0], [16.9, 239.0], [17.0, 239.0], [17.1, 240.0], [17.2, 240.0], [17.3, 241.0], [17.4, 241.0], [17.5, 242.0], [17.6, 242.0], [17.7, 242.0], [17.8, 243.0], [17.9, 243.0], [18.0, 244.0], [18.1, 244.0], [18.2, 244.0], [18.3, 245.0], [18.4, 245.0], [18.5, 246.0], [18.6, 246.0], [18.7, 247.0], [18.8, 247.0], [18.9, 247.0], [19.0, 248.0], [19.1, 248.0], [19.2, 248.0], [19.3, 248.0], [19.4, 249.0], [19.5, 249.0], [19.6, 249.0], [19.7, 250.0], [19.8, 250.0], [19.9, 250.0], [20.0, 251.0], [20.1, 251.0], [20.2, 251.0], [20.3, 252.0], [20.4, 252.0], [20.5, 252.0], [20.6, 253.0], [20.7, 253.0], [20.8, 254.0], [20.9, 254.0], [21.0, 254.0], [21.1, 255.0], [21.2, 255.0], [21.3, 255.0], [21.4, 256.0], [21.5, 256.0], [21.6, 257.0], [21.7, 257.0], [21.8, 258.0], [21.9, 258.0], [22.0, 258.0], [22.1, 259.0], [22.2, 259.0], [22.3, 259.0], [22.4, 260.0], [22.5, 260.0], [22.6, 261.0], [22.7, 261.0], [22.8, 261.0], [22.9, 262.0], [23.0, 262.0], [23.1, 263.0], [23.2, 263.0], [23.3, 263.0], [23.4, 263.0], [23.5, 264.0], [23.6, 264.0], [23.7, 265.0], [23.8, 265.0], [23.9, 265.0], [24.0, 266.0], [24.1, 266.0], [24.2, 266.0], [24.3, 267.0], [24.4, 267.0], [24.5, 267.0], [24.6, 268.0], [24.7, 268.0], [24.8, 268.0], [24.9, 268.0], [25.0, 269.0], [25.1, 269.0], [25.2, 269.0], [25.3, 270.0], [25.4, 270.0], [25.5, 270.0], [25.6, 271.0], [25.7, 271.0], [25.8, 271.0], [25.9, 272.0], [26.0, 272.0], [26.1, 272.0], [26.2, 273.0], [26.3, 273.0], [26.4, 273.0], [26.5, 274.0], [26.6, 274.0], [26.7, 275.0], [26.8, 275.0], [26.9, 275.0], [27.0, 276.0], [27.1, 276.0], [27.2, 276.0], [27.3, 277.0], [27.4, 277.0], [27.5, 277.0], [27.6, 278.0], [27.7, 278.0], [27.8, 278.0], [27.9, 279.0], [28.0, 279.0], [28.1, 279.0], [28.2, 280.0], [28.3, 280.0], [28.4, 280.0], [28.5, 281.0], [28.6, 281.0], [28.7, 281.0], [28.8, 282.0], [28.9, 282.0], [29.0, 282.0], [29.1, 283.0], [29.2, 283.0], [29.3, 283.0], [29.4, 284.0], [29.5, 284.0], [29.6, 284.0], [29.7, 284.0], [29.8, 285.0], [29.9, 285.0], [30.0, 285.0], [30.1, 286.0], [30.2, 286.0], [30.3, 286.0], [30.4, 287.0], [30.5, 287.0], [30.6, 287.0], [30.7, 288.0], [30.8, 288.0], [30.9, 288.0], [31.0, 288.0], [31.1, 289.0], [31.2, 289.0], [31.3, 289.0], [31.4, 290.0], [31.5, 290.0], [31.6, 290.0], [31.7, 290.0], [31.8, 291.0], [31.9, 291.0], [32.0, 291.0], [32.1, 291.0], [32.2, 292.0], [32.3, 292.0], [32.4, 292.0], [32.5, 293.0], [32.6, 293.0], [32.7, 293.0], [32.8, 293.0], [32.9, 293.0], [33.0, 294.0], [33.1, 294.0], [33.2, 294.0], [33.3, 295.0], [33.4, 295.0], [33.5, 295.0], [33.6, 296.0], [33.7, 296.0], [33.8, 296.0], [33.9, 296.0], [34.0, 297.0], [34.1, 297.0], [34.2, 297.0], [34.3, 297.0], [34.4, 298.0], [34.5, 298.0], [34.6, 298.0], [34.7, 299.0], [34.8, 299.0], [34.9, 299.0], [35.0, 299.0], [35.1, 300.0], [35.2, 300.0], [35.3, 300.0], [35.4, 300.0], [35.5, 301.0], [35.6, 301.0], [35.7, 301.0], [35.8, 301.0], [35.9, 302.0], [36.0, 302.0], [36.1, 302.0], [36.2, 302.0], [36.3, 303.0], [36.4, 303.0], [36.5, 303.0], [36.6, 304.0], [36.7, 304.0], [36.8, 304.0], [36.9, 304.0], [37.0, 304.0], [37.1, 305.0], [37.2, 305.0], [37.3, 305.0], [37.4, 305.0], [37.5, 306.0], [37.6, 306.0], [37.7, 306.0], [37.8, 307.0], [37.9, 307.0], [38.0, 307.0], [38.1, 307.0], [38.2, 308.0], [38.3, 308.0], [38.4, 308.0], [38.5, 308.0], [38.6, 308.0], [38.7, 309.0], [38.8, 309.0], [38.9, 309.0], [39.0, 309.0], [39.1, 310.0], [39.2, 310.0], [39.3, 310.0], [39.4, 311.0], [39.5, 311.0], [39.6, 311.0], [39.7, 312.0], [39.8, 312.0], [39.9, 312.0], [40.0, 312.0], [40.1, 313.0], [40.2, 313.0], [40.3, 313.0], [40.4, 313.0], [40.5, 314.0], [40.6, 314.0], [40.7, 314.0], [40.8, 315.0], [40.9, 315.0], [41.0, 315.0], [41.1, 316.0], [41.2, 316.0], [41.3, 316.0], [41.4, 316.0], [41.5, 317.0], [41.6, 317.0], [41.7, 317.0], [41.8, 318.0], [41.9, 318.0], [42.0, 318.0], [42.1, 318.0], [42.2, 319.0], [42.3, 319.0], [42.4, 319.0], [42.5, 319.0], [42.6, 320.0], [42.7, 320.0], [42.8, 320.0], [42.9, 321.0], [43.0, 321.0], [43.1, 321.0], [43.2, 321.0], [43.3, 322.0], [43.4, 322.0], [43.5, 322.0], [43.6, 322.0], [43.7, 323.0], [43.8, 323.0], [43.9, 323.0], [44.0, 323.0], [44.1, 324.0], [44.2, 324.0], [44.3, 324.0], [44.4, 324.0], [44.5, 325.0], [44.6, 325.0], [44.7, 325.0], [44.8, 325.0], [44.9, 326.0], [45.0, 326.0], [45.1, 326.0], [45.2, 327.0], [45.3, 327.0], [45.4, 327.0], [45.5, 327.0], [45.6, 328.0], [45.7, 328.0], [45.8, 328.0], [45.9, 328.0], [46.0, 329.0], [46.1, 329.0], [46.2, 329.0], [46.3, 329.0], [46.4, 330.0], [46.5, 330.0], [46.6, 330.0], [46.7, 330.0], [46.8, 331.0], [46.9, 331.0], [47.0, 331.0], [47.1, 331.0], [47.2, 332.0], [47.3, 332.0], [47.4, 332.0], [47.5, 332.0], [47.6, 333.0], [47.7, 333.0], [47.8, 333.0], [47.9, 333.0], [48.0, 334.0], [48.1, 334.0], [48.2, 334.0], [48.3, 334.0], [48.4, 335.0], [48.5, 335.0], [48.6, 335.0], [48.7, 335.0], [48.8, 336.0], [48.9, 336.0], [49.0, 336.0], [49.1, 337.0], [49.2, 337.0], [49.3, 338.0], [49.4, 338.0], [49.5, 338.0], [49.6, 338.0], [49.7, 338.0], [49.8, 339.0], [49.9, 339.0], [50.0, 339.0], [50.1, 339.0], [50.2, 340.0], [50.3, 340.0], [50.4, 340.0], [50.5, 341.0], [50.6, 341.0], [50.7, 341.0], [50.8, 342.0], [50.9, 342.0], [51.0, 342.0], [51.1, 343.0], [51.2, 343.0], [51.3, 343.0], [51.4, 344.0], [51.5, 344.0], [51.6, 344.0], [51.7, 345.0], [51.8, 345.0], [51.9, 345.0], [52.0, 345.0], [52.1, 346.0], [52.2, 346.0], [52.3, 346.0], [52.4, 347.0], [52.5, 347.0], [52.6, 347.0], [52.7, 347.0], [52.8, 348.0], [52.9, 348.0], [53.0, 348.0], [53.1, 348.0], [53.2, 349.0], [53.3, 349.0], [53.4, 349.0], [53.5, 349.0], [53.6, 350.0], [53.7, 350.0], [53.8, 350.0], [53.9, 350.0], [54.0, 350.0], [54.1, 351.0], [54.2, 351.0], [54.3, 351.0], [54.4, 352.0], [54.5, 352.0], [54.6, 352.0], [54.7, 352.0], [54.8, 353.0], [54.9, 353.0], [55.0, 353.0], [55.1, 353.0], [55.2, 353.0], [55.3, 354.0], [55.4, 354.0], [55.5, 354.0], [55.6, 354.0], [55.7, 355.0], [55.8, 355.0], [55.9, 355.0], [56.0, 356.0], [56.1, 356.0], [56.2, 356.0], [56.3, 356.0], [56.4, 357.0], [56.5, 357.0], [56.6, 357.0], [56.7, 358.0], [56.8, 358.0], [56.9, 358.0], [57.0, 358.0], [57.1, 359.0], [57.2, 359.0], [57.3, 359.0], [57.4, 360.0], [57.5, 360.0], [57.6, 360.0], [57.7, 360.0], [57.8, 360.0], [57.9, 361.0], [58.0, 361.0], [58.1, 361.0], [58.2, 362.0], [58.3, 362.0], [58.4, 362.0], [58.5, 362.0], [58.6, 363.0], [58.7, 363.0], [58.8, 363.0], [58.9, 363.0], [59.0, 364.0], [59.1, 364.0], [59.2, 364.0], [59.3, 364.0], [59.4, 365.0], [59.5, 365.0], [59.6, 365.0], [59.7, 365.0], [59.8, 365.0], [59.9, 366.0], [60.0, 366.0], [60.1, 366.0], [60.2, 367.0], [60.3, 367.0], [60.4, 367.0], [60.5, 367.0], [60.6, 367.0], [60.7, 368.0], [60.8, 368.0], [60.9, 368.0], [61.0, 369.0], [61.1, 369.0], [61.2, 369.0], [61.3, 369.0], [61.4, 370.0], [61.5, 370.0], [61.6, 370.0], [61.7, 370.0], [61.8, 371.0], [61.9, 371.0], [62.0, 371.0], [62.1, 371.0], [62.2, 372.0], [62.3, 372.0], [62.4, 372.0], [62.5, 373.0], [62.6, 373.0], [62.7, 373.0], [62.8, 374.0], [62.9, 374.0], [63.0, 374.0], [63.1, 375.0], [63.2, 375.0], [63.3, 375.0], [63.4, 376.0], [63.5, 376.0], [63.6, 377.0], [63.7, 377.0], [63.8, 377.0], [63.9, 378.0], [64.0, 378.0], [64.1, 378.0], [64.2, 379.0], [64.3, 379.0], [64.4, 379.0], [64.5, 379.0], [64.6, 380.0], [64.7, 380.0], [64.8, 380.0], [64.9, 380.0], [65.0, 381.0], [65.1, 381.0], [65.2, 381.0], [65.3, 381.0], [65.4, 382.0], [65.5, 382.0], [65.6, 382.0], [65.7, 383.0], [65.8, 383.0], [65.9, 383.0], [66.0, 383.0], [66.1, 384.0], [66.2, 384.0], [66.3, 384.0], [66.4, 385.0], [66.5, 385.0], [66.6, 385.0], [66.7, 386.0], [66.8, 386.0], [66.9, 386.0], [67.0, 387.0], [67.1, 387.0], [67.2, 387.0], [67.3, 388.0], [67.4, 388.0], [67.5, 388.0], [67.6, 389.0], [67.7, 389.0], [67.8, 389.0], [67.9, 390.0], [68.0, 390.0], [68.1, 390.0], [68.2, 391.0], [68.3, 391.0], [68.4, 391.0], [68.5, 392.0], [68.6, 392.0], [68.7, 392.0], [68.8, 393.0], [68.9, 393.0], [69.0, 394.0], [69.1, 394.0], [69.2, 394.0], [69.3, 395.0], [69.4, 395.0], [69.5, 395.0], [69.6, 396.0], [69.7, 396.0], [69.8, 397.0], [69.9, 397.0], [70.0, 397.0], [70.1, 397.0], [70.2, 398.0], [70.3, 398.0], [70.4, 399.0], [70.5, 399.0], [70.6, 399.0], [70.7, 399.0], [70.8, 400.0], [70.9, 400.0], [71.0, 401.0], [71.1, 401.0], [71.2, 402.0], [71.3, 402.0], [71.4, 402.0], [71.5, 403.0], [71.6, 403.0], [71.7, 403.0], [71.8, 404.0], [71.9, 404.0], [72.0, 404.0], [72.1, 404.0], [72.2, 405.0], [72.3, 405.0], [72.4, 405.0], [72.5, 406.0], [72.6, 406.0], [72.7, 406.0], [72.8, 407.0], [72.9, 407.0], [73.0, 407.0], [73.1, 408.0], [73.2, 408.0], [73.3, 408.0], [73.4, 409.0], [73.5, 409.0], [73.6, 410.0], [73.7, 410.0], [73.8, 410.0], [73.9, 411.0], [74.0, 411.0], [74.1, 411.0], [74.2, 412.0], [74.3, 412.0], [74.4, 412.0], [74.5, 413.0], [74.6, 413.0], [74.7, 414.0], [74.8, 414.0], [74.9, 414.0], [75.0, 415.0], [75.1, 415.0], [75.2, 415.0], [75.3, 416.0], [75.4, 416.0], [75.5, 417.0], [75.6, 417.0], [75.7, 417.0], [75.8, 418.0], [75.9, 418.0], [76.0, 418.0], [76.1, 419.0], [76.2, 419.0], [76.3, 420.0], [76.4, 420.0], [76.5, 420.0], [76.6, 421.0], [76.7, 421.0], [76.8, 422.0], [76.9, 422.0], [77.0, 422.0], [77.1, 423.0], [77.2, 423.0], [77.3, 424.0], [77.4, 424.0], [77.5, 424.0], [77.6, 425.0], [77.7, 425.0], [77.8, 425.0], [77.9, 426.0], [78.0, 426.0], [78.1, 426.0], [78.2, 427.0], [78.3, 427.0], [78.4, 427.0], [78.5, 428.0], [78.6, 428.0], [78.7, 428.0], [78.8, 429.0], [78.9, 429.0], [79.0, 430.0], [79.1, 430.0], [79.2, 431.0], [79.3, 431.0], [79.4, 432.0], [79.5, 432.0], [79.6, 432.0], [79.7, 433.0], [79.8, 433.0], [79.9, 434.0], [80.0, 434.0], [80.1, 434.0], [80.2, 435.0], [80.3, 435.0], [80.4, 436.0], [80.5, 436.0], [80.6, 437.0], [80.7, 437.0], [80.8, 438.0], [80.9, 438.0], [81.0, 438.0], [81.1, 439.0], [81.2, 439.0], [81.3, 440.0], [81.4, 440.0], [81.5, 440.0], [81.6, 441.0], [81.7, 441.0], [81.8, 441.0], [81.9, 442.0], [82.0, 442.0], [82.1, 443.0], [82.2, 443.0], [82.3, 443.0], [82.4, 444.0], [82.5, 445.0], [82.6, 445.0], [82.7, 446.0], [82.8, 446.0], [82.9, 447.0], [83.0, 447.0], [83.1, 448.0], [83.2, 448.0], [83.3, 449.0], [83.4, 449.0], [83.5, 450.0], [83.6, 450.0], [83.7, 451.0], [83.8, 452.0], [83.9, 452.0], [84.0, 453.0], [84.1, 454.0], [84.2, 454.0], [84.3, 455.0], [84.4, 456.0], [84.5, 456.0], [84.6, 457.0], [84.7, 457.0], [84.8, 458.0], [84.9, 458.0], [85.0, 459.0], [85.1, 459.0], [85.2, 460.0], [85.3, 460.0], [85.4, 461.0], [85.5, 461.0], [85.6, 462.0], [85.7, 462.0], [85.8, 463.0], [85.9, 463.0], [86.0, 464.0], [86.1, 464.0], [86.2, 465.0], [86.3, 465.0], [86.4, 466.0], [86.5, 466.0], [86.6, 467.0], [86.7, 468.0], [86.8, 469.0], [86.9, 469.0], [87.0, 470.0], [87.1, 470.0], [87.2, 471.0], [87.3, 471.0], [87.4, 472.0], [87.5, 473.0], [87.6, 473.0], [87.7, 474.0], [87.8, 474.0], [87.9, 475.0], [88.0, 476.0], [88.1, 476.0], [88.2, 477.0], [88.3, 477.0], [88.4, 478.0], [88.5, 479.0], [88.6, 480.0], [88.7, 481.0], [88.8, 482.0], [88.9, 482.0], [89.0, 483.0], [89.1, 484.0], [89.2, 485.0], [89.3, 486.0], [89.4, 486.0], [89.5, 487.0], [89.6, 488.0], [89.7, 489.0], [89.8, 490.0], [89.9, 492.0], [90.0, 493.0], [90.1, 494.0], [90.2, 495.0], [90.3, 496.0], [90.4, 497.0], [90.5, 498.0], [90.6, 499.0], [90.7, 500.0], [90.8, 502.0], [90.9, 503.0], [91.0, 504.0], [91.1, 505.0], [91.2, 506.0], [91.3, 507.0], [91.4, 508.0], [91.5, 510.0], [91.6, 511.0], [91.7, 512.0], [91.8, 513.0], [91.9, 514.0], [92.0, 515.0], [92.1, 516.0], [92.2, 518.0], [92.3, 519.0], [92.4, 520.0], [92.5, 522.0], [92.6, 523.0], [92.7, 525.0], [92.8, 527.0], [92.9, 528.0], [93.0, 529.0], [93.1, 531.0], [93.2, 532.0], [93.3, 533.0], [93.4, 535.0], [93.5, 536.0], [93.6, 537.0], [93.7, 539.0], [93.8, 540.0], [93.9, 541.0], [94.0, 542.0], [94.1, 543.0], [94.2, 546.0], [94.3, 547.0], [94.4, 548.0], [94.5, 550.0], [94.6, 550.0], [94.7, 552.0], [94.8, 552.0], [94.9, 554.0], [95.0, 555.0], [95.1, 557.0], [95.2, 559.0], [95.3, 560.0], [95.4, 562.0], [95.5, 564.0], [95.6, 565.0], [95.7, 567.0], [95.8, 568.0], [95.9, 571.0], [96.0, 573.0], [96.1, 575.0], [96.2, 576.0], [96.3, 578.0], [96.4, 580.0], [96.5, 582.0], [96.6, 583.0], [96.7, 585.0], [96.8, 588.0], [96.9, 590.0], [97.0, 593.0], [97.1, 596.0], [97.2, 599.0], [97.3, 602.0], [97.4, 604.0], [97.5, 608.0], [97.6, 611.0], [97.7, 615.0], [97.8, 618.0], [97.9, 622.0], [98.0, 627.0], [98.1, 635.0], [98.2, 638.0], [98.3, 641.0], [98.4, 647.0], [98.5, 655.0], [98.6, 662.0], [98.7, 667.0], [98.8, 672.0], [98.9, 677.0], [99.0, 684.0], [99.1, 692.0], [99.2, 700.0], [99.3, 711.0], [99.4, 715.0], [99.5, 722.0], [99.6, 733.0], [99.7, 742.0], [99.8, 749.0], [99.9, 779.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 2.0, "minX": 0.0, "maxY": 5957.0, "series": [{"data": [[0.0, 258.0], [600.0, 329.0], [300.0, 5957.0], [700.0, 124.0], [400.0, 3316.0], [100.0, 1459.0], [200.0, 4124.0], [800.0, 9.0], [900.0, 2.0], [500.0, 1100.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 900.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 1549.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 15129.0, "series": [{"data": [[0.0, 15129.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 1549.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 40.49546204620462, "minX": 1.7968647E12, "maxY": 50.0, "series": [{"data": [[1.79686476E12, 50.0], [1.7968647E12, 40.49546204620462], [1.79686482E12, 49.795560747663544]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686482E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 71.51724137931033, "minX": 1.0, "maxY": 513.0, "series": [{"data": [[2.0, 503.0], [3.0, 513.0], [4.0, 480.0], [5.0, 480.0], [6.0, 479.0], [7.0, 442.33333333333337], [8.0, 116.56521739130436], [9.0, 86.7037037037037], [10.0, 71.51724137931033], [11.0, 116.7], [12.0, 114.95652173913044], [13.0, 147.80952380952382], [14.0, 109.34482758620689], [15.0, 142.8], [16.0, 125.10714285714285], [17.0, 127.24000000000001], [18.0, 131.82758620689657], [19.0, 210.8421052631579], [20.0, 168.48275862068968], [21.0, 153.92000000000004], [22.0, 165.2857142857143], [23.0, 144.81249999999994], [24.0, 183.51851851851853], [25.0, 192.1538461538462], [26.0, 215.14285714285714], [27.0, 195.02631578947373], [28.0, 165.87878787878788], [29.0, 186.8181818181818], [30.0, 190.22222222222223], [31.0, 248.13793103448276], [32.0, 255.21052631578948], [33.0, 317.3043478260869], [34.0, 284.84000000000003], [35.0, 281.0714285714285], [36.0, 246.7878787878788], [37.0, 261.6], [38.0, 292.4166666666667], [39.0, 380.53333333333336], [40.0, 416.09999999999997], [41.0, 442.7], [42.0, 403.31999999999994], [43.0, 312.3235294117647], [44.0, 281.5666666666667], [45.0, 342.05], [46.0, 393.8275862068965], [47.0, 345.1785714285715], [48.0, 337.1851851851852], [49.0, 356.57692307692304], [50.0, 353.3314483999488], [1.0, 496.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.54514929847689, 344.93104688811616]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 7070.0, "minX": 1.7968647E12, "maxY": 1127589.25, "series": [{"data": [[1.79686476E12, 1127589.25], [1.7968647E12, 330826.98333333334], [1.79686482E12, 817787.2]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79686476E12, 24097.5], [1.7968647E12, 7070.0], [1.79686482E12, 17476.666666666668]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686482E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 298.1732673267332, "minX": 1.7968647E12, "maxY": 361.2339627208908, "series": [{"data": [[1.79686476E12, 361.2339627208908], [1.7968647E12, 298.1732673267332], [1.79686482E12, 341.36732309746316]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686482E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 298.13943894389405, "minX": 1.7968647E12, "maxY": 361.22319051077136, "series": [{"data": [[1.79686476E12, 361.22319051077136], [1.7968647E12, 298.13943894389405], [1.79686482E12, 341.3629839786387]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686482E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.7968647E12, "maxY": 3.987211221122113, "series": [{"data": [[1.79686476E12, 1.4665940450254196], [1.7968647E12, 3.987211221122113], [1.79686482E12, 0.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686482E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 23.0, "minX": 1.7968647E12, "maxY": 960.0, "series": [{"data": [[1.79686476E12, 960.0], [1.7968647E12, 742.0], [1.79686482E12, 810.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79686476E12, 490.0], [1.7968647E12, 422.0], [1.79686482E12, 540.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79686476E12, 642.1099999999997], [1.7968647E12, 506.0], [1.79686482E12, 718.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79686476E12, 541.0], [1.7968647E12, 459.5], [1.79686482E12, 605.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79686476E12, 88.0], [1.7968647E12, 23.0], [1.79686482E12, 82.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79686476E12, 355.0], [1.7968647E12, 315.5], [1.79686482E12, 316.5]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686482E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 52.0, "minX": 35.0, "maxY": 670.0, "series": [{"data": [[35.0, 52.0], [79.0, 633.0], [77.0, 534.0], [81.0, 670.0], [85.0, 562.0], [91.0, 448.0], [89.0, 500.0], [90.0, 548.0], [88.0, 480.5], [93.0, 364.0], [96.0, 526.5], [100.0, 468.5], [105.0, 485.0], [110.0, 408.5], [108.0, 450.5], [115.0, 348.0], [114.0, 387.5], [113.0, 405.0], [116.0, 459.5], [122.0, 396.0], [120.0, 424.0], [121.0, 375.0], [126.0, 383.5], [127.0, 353.0], [124.0, 273.0], [125.0, 377.0], [128.0, 365.0], [130.0, 375.5], [134.0, 366.0], [135.0, 358.0], [129.0, 335.0], [131.0, 381.0], [132.0, 347.0], [136.0, 249.5], [139.0, 368.5], [141.0, 346.0], [137.0, 335.0], [138.0, 338.0], [140.0, 353.0], [142.0, 329.0], [144.0, 251.0], [147.0, 324.0], [151.0, 332.0], [148.0, 338.0], [149.0, 322.0], [146.0, 323.0], [156.0, 326.0], [155.0, 325.0], [152.0, 325.5], [157.0, 259.0], [159.0, 237.0], [153.0, 312.5], [164.0, 334.5], [167.0, 282.0], [162.0, 306.0], [160.0, 318.5], [161.0, 357.0], [171.0, 296.0], [168.0, 303.0], [170.0, 272.0], [173.0, 308.5], [178.0, 271.0], [181.0, 267.0], [188.0, 315.5], [184.0, 263.5], [192.0, 274.5], [200.0, 216.5], [203.0, 272.0], [209.0, 225.0], [223.0, 183.0], [225.0, 211.0], [230.0, 211.0], [236.0, 195.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 236.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 52.0, "minX": 35.0, "maxY": 670.0, "series": [{"data": [[35.0, 52.0], [79.0, 633.0], [77.0, 534.0], [81.0, 670.0], [85.0, 562.0], [91.0, 448.0], [89.0, 500.0], [90.0, 547.5], [88.0, 480.5], [93.0, 364.0], [96.0, 526.5], [100.0, 468.5], [105.0, 485.0], [110.0, 408.5], [108.0, 450.5], [115.0, 348.0], [114.0, 387.5], [113.0, 405.0], [116.0, 459.5], [122.0, 396.0], [120.0, 424.0], [121.0, 375.0], [126.0, 383.5], [127.0, 353.0], [124.0, 273.0], [125.0, 377.0], [128.0, 365.0], [130.0, 375.0], [134.0, 366.0], [135.0, 358.0], [129.0, 335.0], [131.0, 381.0], [132.0, 347.0], [136.0, 249.5], [139.0, 368.5], [141.0, 346.0], [137.0, 335.0], [138.0, 338.0], [140.0, 353.0], [142.0, 329.0], [144.0, 251.0], [147.0, 324.0], [151.0, 332.0], [148.0, 338.0], [149.0, 322.0], [146.0, 323.0], [156.0, 325.5], [155.0, 325.0], [152.0, 325.5], [157.0, 259.0], [159.0, 237.0], [153.0, 312.5], [164.0, 334.5], [167.0, 282.0], [162.0, 306.0], [160.0, 318.5], [161.0, 357.0], [171.0, 296.0], [168.0, 303.0], [170.0, 272.0], [173.0, 308.5], [178.0, 271.0], [181.0, 267.0], [188.0, 315.5], [184.0, 263.5], [192.0, 274.5], [200.0, 216.5], [203.0, 272.0], [209.0, 225.0], [223.0, 183.0], [225.0, 211.0], [230.0, 211.0], [236.0, 195.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 236.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 41.21666666666667, "minX": 1.7968647E12, "maxY": 137.71666666666667, "series": [{"data": [[1.79686476E12, 137.71666666666667], [1.7968647E12, 41.21666666666667], [1.79686482E12, 99.03333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686482E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 40.4, "minX": 1.7968647E12, "maxY": 137.7, "series": [{"data": [[1.79686476E12, 137.7], [1.7968647E12, 40.4], [1.79686482E12, 99.86666666666666]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686482E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 40.4, "minX": 1.7968647E12, "maxY": 137.7, "series": [{"data": [[1.79686476E12, 137.7], [1.7968647E12, 40.4], [1.79686482E12, 99.86666666666666]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686482E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 40.4, "minX": 1.7968647E12, "maxY": 137.7, "series": [{"data": [[1.79686476E12, 137.7], [1.7968647E12, 40.4], [1.79686482E12, 99.86666666666666]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686482E12, "title": "Total Transactions Per Second"}},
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

