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
        data: {"result": {"minY": 26.0, "minX": 0.0, "maxY": 9108.0, "series": [{"data": [[0.0, 26.0], [0.1, 42.0], [0.2, 52.0], [0.3, 61.0], [0.4, 65.0], [0.5, 69.0], [0.6, 74.0], [0.7, 80.0], [0.8, 84.0], [0.9, 90.0], [1.0, 92.0], [1.1, 95.0], [1.2, 97.0], [1.3, 101.0], [1.4, 104.0], [1.5, 106.0], [1.6, 108.0], [1.7, 109.0], [1.8, 111.0], [1.9, 112.0], [2.0, 113.0], [2.1, 115.0], [2.2, 117.0], [2.3, 119.0], [2.4, 121.0], [2.5, 121.0], [2.6, 122.0], [2.7, 124.0], [2.8, 125.0], [2.9, 126.0], [3.0, 127.0], [3.1, 128.0], [3.2, 129.0], [3.3, 131.0], [3.4, 132.0], [3.5, 132.0], [3.6, 133.0], [3.7, 134.0], [3.8, 135.0], [3.9, 136.0], [4.0, 138.0], [4.1, 139.0], [4.2, 140.0], [4.3, 141.0], [4.4, 142.0], [4.5, 143.0], [4.6, 145.0], [4.7, 148.0], [4.8, 150.0], [4.9, 153.0], [5.0, 154.0], [5.1, 155.0], [5.2, 157.0], [5.3, 158.0], [5.4, 159.0], [5.5, 160.0], [5.6, 161.0], [5.7, 162.0], [5.8, 163.0], [5.9, 164.0], [6.0, 165.0], [6.1, 166.0], [6.2, 168.0], [6.3, 169.0], [6.4, 171.0], [6.5, 172.0], [6.6, 172.0], [6.7, 174.0], [6.8, 175.0], [6.9, 176.0], [7.0, 177.0], [7.1, 178.0], [7.2, 179.0], [7.3, 180.0], [7.4, 180.0], [7.5, 181.0], [7.6, 182.0], [7.7, 183.0], [7.8, 183.0], [7.9, 185.0], [8.0, 185.0], [8.1, 187.0], [8.2, 188.0], [8.3, 188.0], [8.4, 189.0], [8.5, 190.0], [8.6, 191.0], [8.7, 191.0], [8.8, 192.0], [8.9, 193.0], [9.0, 193.0], [9.1, 194.0], [9.2, 194.0], [9.3, 195.0], [9.4, 196.0], [9.5, 197.0], [9.6, 197.0], [9.7, 197.0], [9.8, 198.0], [9.9, 199.0], [10.0, 199.0], [10.1, 200.0], [10.2, 201.0], [10.3, 202.0], [10.4, 202.0], [10.5, 204.0], [10.6, 204.0], [10.7, 205.0], [10.8, 206.0], [10.9, 207.0], [11.0, 208.0], [11.1, 208.0], [11.2, 209.0], [11.3, 209.0], [11.4, 210.0], [11.5, 211.0], [11.6, 211.0], [11.7, 212.0], [11.8, 212.0], [11.9, 213.0], [12.0, 214.0], [12.1, 215.0], [12.2, 215.0], [12.3, 216.0], [12.4, 216.0], [12.5, 217.0], [12.6, 217.0], [12.7, 218.0], [12.8, 218.0], [12.9, 219.0], [13.0, 219.0], [13.1, 220.0], [13.2, 220.0], [13.3, 221.0], [13.4, 222.0], [13.5, 223.0], [13.6, 223.0], [13.7, 224.0], [13.8, 224.0], [13.9, 225.0], [14.0, 226.0], [14.1, 226.0], [14.2, 227.0], [14.3, 228.0], [14.4, 228.0], [14.5, 229.0], [14.6, 230.0], [14.7, 231.0], [14.8, 231.0], [14.9, 232.0], [15.0, 233.0], [15.1, 233.0], [15.2, 234.0], [15.3, 234.0], [15.4, 235.0], [15.5, 236.0], [15.6, 236.0], [15.7, 237.0], [15.8, 237.0], [15.9, 238.0], [16.0, 238.0], [16.1, 239.0], [16.2, 239.0], [16.3, 240.0], [16.4, 241.0], [16.5, 241.0], [16.6, 241.0], [16.7, 242.0], [16.8, 242.0], [16.9, 243.0], [17.0, 244.0], [17.1, 244.0], [17.2, 245.0], [17.3, 245.0], [17.4, 246.0], [17.5, 247.0], [17.6, 247.0], [17.7, 247.0], [17.8, 248.0], [17.9, 248.0], [18.0, 249.0], [18.1, 249.0], [18.2, 249.0], [18.3, 250.0], [18.4, 250.0], [18.5, 251.0], [18.6, 251.0], [18.7, 251.0], [18.8, 251.0], [18.9, 252.0], [19.0, 252.0], [19.1, 253.0], [19.2, 253.0], [19.3, 254.0], [19.4, 254.0], [19.5, 254.0], [19.6, 255.0], [19.7, 255.0], [19.8, 256.0], [19.9, 256.0], [20.0, 256.0], [20.1, 257.0], [20.2, 257.0], [20.3, 258.0], [20.4, 258.0], [20.5, 258.0], [20.6, 259.0], [20.7, 259.0], [20.8, 259.0], [20.9, 259.0], [21.0, 260.0], [21.1, 260.0], [21.2, 260.0], [21.3, 261.0], [21.4, 261.0], [21.5, 262.0], [21.6, 262.0], [21.7, 262.0], [21.8, 263.0], [21.9, 263.0], [22.0, 264.0], [22.1, 264.0], [22.2, 264.0], [22.3, 265.0], [22.4, 265.0], [22.5, 266.0], [22.6, 266.0], [22.7, 266.0], [22.8, 267.0], [22.9, 267.0], [23.0, 268.0], [23.1, 268.0], [23.2, 269.0], [23.3, 269.0], [23.4, 270.0], [23.5, 270.0], [23.6, 270.0], [23.7, 271.0], [23.8, 271.0], [23.9, 271.0], [24.0, 272.0], [24.1, 272.0], [24.2, 272.0], [24.3, 273.0], [24.4, 273.0], [24.5, 274.0], [24.6, 274.0], [24.7, 274.0], [24.8, 275.0], [24.9, 275.0], [25.0, 275.0], [25.1, 275.0], [25.2, 276.0], [25.3, 276.0], [25.4, 277.0], [25.5, 277.0], [25.6, 277.0], [25.7, 278.0], [25.8, 278.0], [25.9, 278.0], [26.0, 279.0], [26.1, 279.0], [26.2, 279.0], [26.3, 279.0], [26.4, 280.0], [26.5, 280.0], [26.6, 280.0], [26.7, 281.0], [26.8, 281.0], [26.9, 281.0], [27.0, 281.0], [27.1, 282.0], [27.2, 282.0], [27.3, 282.0], [27.4, 283.0], [27.5, 283.0], [27.6, 283.0], [27.7, 283.0], [27.8, 284.0], [27.9, 284.0], [28.0, 285.0], [28.1, 285.0], [28.2, 285.0], [28.3, 286.0], [28.4, 286.0], [28.5, 286.0], [28.6, 286.0], [28.7, 287.0], [28.8, 287.0], [28.9, 287.0], [29.0, 287.0], [29.1, 288.0], [29.2, 288.0], [29.3, 288.0], [29.4, 289.0], [29.5, 289.0], [29.6, 289.0], [29.7, 289.0], [29.8, 290.0], [29.9, 290.0], [30.0, 290.0], [30.1, 290.0], [30.2, 291.0], [30.3, 291.0], [30.4, 291.0], [30.5, 291.0], [30.6, 292.0], [30.7, 292.0], [30.8, 292.0], [30.9, 293.0], [31.0, 293.0], [31.1, 293.0], [31.2, 294.0], [31.3, 294.0], [31.4, 294.0], [31.5, 294.0], [31.6, 295.0], [31.7, 295.0], [31.8, 295.0], [31.9, 295.0], [32.0, 296.0], [32.1, 296.0], [32.2, 296.0], [32.3, 296.0], [32.4, 297.0], [32.5, 297.0], [32.6, 297.0], [32.7, 297.0], [32.8, 297.0], [32.9, 298.0], [33.0, 298.0], [33.1, 298.0], [33.2, 298.0], [33.3, 299.0], [33.4, 299.0], [33.5, 299.0], [33.6, 299.0], [33.7, 300.0], [33.8, 300.0], [33.9, 300.0], [34.0, 300.0], [34.1, 300.0], [34.2, 301.0], [34.3, 301.0], [34.4, 301.0], [34.5, 301.0], [34.6, 301.0], [34.7, 302.0], [34.8, 302.0], [34.9, 302.0], [35.0, 302.0], [35.1, 302.0], [35.2, 303.0], [35.3, 303.0], [35.4, 303.0], [35.5, 303.0], [35.6, 304.0], [35.7, 304.0], [35.8, 304.0], [35.9, 304.0], [36.0, 304.0], [36.1, 305.0], [36.2, 305.0], [36.3, 305.0], [36.4, 306.0], [36.5, 306.0], [36.6, 306.0], [36.7, 306.0], [36.8, 307.0], [36.9, 307.0], [37.0, 307.0], [37.1, 307.0], [37.2, 307.0], [37.3, 308.0], [37.4, 308.0], [37.5, 308.0], [37.6, 309.0], [37.7, 309.0], [37.8, 309.0], [37.9, 309.0], [38.0, 310.0], [38.1, 310.0], [38.2, 310.0], [38.3, 310.0], [38.4, 310.0], [38.5, 311.0], [38.6, 311.0], [38.7, 311.0], [38.8, 311.0], [38.9, 312.0], [39.0, 312.0], [39.1, 312.0], [39.2, 312.0], [39.3, 313.0], [39.4, 313.0], [39.5, 313.0], [39.6, 313.0], [39.7, 314.0], [39.8, 314.0], [39.9, 314.0], [40.0, 314.0], [40.1, 314.0], [40.2, 315.0], [40.3, 315.0], [40.4, 315.0], [40.5, 316.0], [40.6, 316.0], [40.7, 316.0], [40.8, 316.0], [40.9, 317.0], [41.0, 317.0], [41.1, 317.0], [41.2, 317.0], [41.3, 317.0], [41.4, 318.0], [41.5, 318.0], [41.6, 318.0], [41.7, 318.0], [41.8, 319.0], [41.9, 319.0], [42.0, 319.0], [42.1, 319.0], [42.2, 320.0], [42.3, 320.0], [42.4, 320.0], [42.5, 320.0], [42.6, 320.0], [42.7, 321.0], [42.8, 321.0], [42.9, 321.0], [43.0, 321.0], [43.1, 322.0], [43.2, 322.0], [43.3, 322.0], [43.4, 322.0], [43.5, 323.0], [43.6, 323.0], [43.7, 323.0], [43.8, 323.0], [43.9, 324.0], [44.0, 324.0], [44.1, 324.0], [44.2, 324.0], [44.3, 325.0], [44.4, 325.0], [44.5, 325.0], [44.6, 325.0], [44.7, 325.0], [44.8, 326.0], [44.9, 326.0], [45.0, 326.0], [45.1, 326.0], [45.2, 326.0], [45.3, 327.0], [45.4, 327.0], [45.5, 327.0], [45.6, 327.0], [45.7, 327.0], [45.8, 328.0], [45.9, 328.0], [46.0, 328.0], [46.1, 328.0], [46.2, 328.0], [46.3, 329.0], [46.4, 329.0], [46.5, 329.0], [46.6, 329.0], [46.7, 329.0], [46.8, 330.0], [46.9, 330.0], [47.0, 330.0], [47.1, 330.0], [47.2, 331.0], [47.3, 331.0], [47.4, 331.0], [47.5, 331.0], [47.6, 332.0], [47.7, 332.0], [47.8, 332.0], [47.9, 332.0], [48.0, 332.0], [48.1, 333.0], [48.2, 333.0], [48.3, 333.0], [48.4, 333.0], [48.5, 334.0], [48.6, 334.0], [48.7, 334.0], [48.8, 334.0], [48.9, 334.0], [49.0, 335.0], [49.1, 335.0], [49.2, 335.0], [49.3, 335.0], [49.4, 335.0], [49.5, 336.0], [49.6, 336.0], [49.7, 336.0], [49.8, 336.0], [49.9, 337.0], [50.0, 337.0], [50.1, 337.0], [50.2, 337.0], [50.3, 338.0], [50.4, 338.0], [50.5, 338.0], [50.6, 338.0], [50.7, 338.0], [50.8, 338.0], [50.9, 339.0], [51.0, 339.0], [51.1, 339.0], [51.2, 339.0], [51.3, 339.0], [51.4, 340.0], [51.5, 340.0], [51.6, 340.0], [51.7, 340.0], [51.8, 341.0], [51.9, 341.0], [52.0, 341.0], [52.1, 341.0], [52.2, 342.0], [52.3, 342.0], [52.4, 342.0], [52.5, 343.0], [52.6, 343.0], [52.7, 343.0], [52.8, 343.0], [52.9, 343.0], [53.0, 344.0], [53.1, 344.0], [53.2, 344.0], [53.3, 345.0], [53.4, 345.0], [53.5, 345.0], [53.6, 345.0], [53.7, 346.0], [53.8, 346.0], [53.9, 346.0], [54.0, 347.0], [54.1, 347.0], [54.2, 347.0], [54.3, 347.0], [54.4, 348.0], [54.5, 348.0], [54.6, 348.0], [54.7, 348.0], [54.8, 349.0], [54.9, 349.0], [55.0, 349.0], [55.1, 349.0], [55.2, 350.0], [55.3, 350.0], [55.4, 350.0], [55.5, 350.0], [55.6, 351.0], [55.7, 351.0], [55.8, 351.0], [55.9, 351.0], [56.0, 352.0], [56.1, 352.0], [56.2, 352.0], [56.3, 353.0], [56.4, 353.0], [56.5, 353.0], [56.6, 354.0], [56.7, 354.0], [56.8, 354.0], [56.9, 354.0], [57.0, 355.0], [57.1, 355.0], [57.2, 355.0], [57.3, 355.0], [57.4, 356.0], [57.5, 356.0], [57.6, 356.0], [57.7, 357.0], [57.8, 357.0], [57.9, 357.0], [58.0, 358.0], [58.1, 358.0], [58.2, 358.0], [58.3, 358.0], [58.4, 359.0], [58.5, 359.0], [58.6, 359.0], [58.7, 360.0], [58.8, 360.0], [58.9, 360.0], [59.0, 361.0], [59.1, 361.0], [59.2, 361.0], [59.3, 362.0], [59.4, 362.0], [59.5, 362.0], [59.6, 362.0], [59.7, 363.0], [59.8, 363.0], [59.9, 363.0], [60.0, 364.0], [60.1, 364.0], [60.2, 364.0], [60.3, 365.0], [60.4, 365.0], [60.5, 365.0], [60.6, 366.0], [60.7, 366.0], [60.8, 367.0], [60.9, 367.0], [61.0, 367.0], [61.1, 367.0], [61.2, 368.0], [61.3, 368.0], [61.4, 369.0], [61.5, 369.0], [61.6, 369.0], [61.7, 370.0], [61.8, 370.0], [61.9, 370.0], [62.0, 371.0], [62.1, 371.0], [62.2, 371.0], [62.3, 372.0], [62.4, 372.0], [62.5, 372.0], [62.6, 373.0], [62.7, 373.0], [62.8, 373.0], [62.9, 374.0], [63.0, 374.0], [63.1, 374.0], [63.2, 375.0], [63.3, 375.0], [63.4, 375.0], [63.5, 375.0], [63.6, 376.0], [63.7, 376.0], [63.8, 376.0], [63.9, 377.0], [64.0, 377.0], [64.1, 378.0], [64.2, 378.0], [64.3, 378.0], [64.4, 378.0], [64.5, 379.0], [64.6, 379.0], [64.7, 380.0], [64.8, 380.0], [64.9, 380.0], [65.0, 381.0], [65.1, 381.0], [65.2, 381.0], [65.3, 382.0], [65.4, 382.0], [65.5, 382.0], [65.6, 383.0], [65.7, 383.0], [65.8, 383.0], [65.9, 384.0], [66.0, 384.0], [66.1, 384.0], [66.2, 384.0], [66.3, 385.0], [66.4, 385.0], [66.5, 386.0], [66.6, 386.0], [66.7, 386.0], [66.8, 387.0], [66.9, 387.0], [67.0, 387.0], [67.1, 388.0], [67.2, 388.0], [67.3, 388.0], [67.4, 389.0], [67.5, 389.0], [67.6, 389.0], [67.7, 390.0], [67.8, 390.0], [67.9, 390.0], [68.0, 391.0], [68.1, 391.0], [68.2, 392.0], [68.3, 392.0], [68.4, 393.0], [68.5, 393.0], [68.6, 394.0], [68.7, 394.0], [68.8, 394.0], [68.9, 395.0], [69.0, 395.0], [69.1, 396.0], [69.2, 396.0], [69.3, 397.0], [69.4, 397.0], [69.5, 397.0], [69.6, 398.0], [69.7, 398.0], [69.8, 399.0], [69.9, 399.0], [70.0, 399.0], [70.1, 399.0], [70.2, 400.0], [70.3, 400.0], [70.4, 401.0], [70.5, 401.0], [70.6, 401.0], [70.7, 402.0], [70.8, 402.0], [70.9, 402.0], [71.0, 403.0], [71.1, 403.0], [71.2, 404.0], [71.3, 404.0], [71.4, 405.0], [71.5, 405.0], [71.6, 405.0], [71.7, 406.0], [71.8, 406.0], [71.9, 407.0], [72.0, 407.0], [72.1, 407.0], [72.2, 408.0], [72.3, 408.0], [72.4, 409.0], [72.5, 409.0], [72.6, 409.0], [72.7, 410.0], [72.8, 410.0], [72.9, 411.0], [73.0, 411.0], [73.1, 412.0], [73.2, 412.0], [73.3, 412.0], [73.4, 413.0], [73.5, 413.0], [73.6, 414.0], [73.7, 414.0], [73.8, 414.0], [73.9, 415.0], [74.0, 415.0], [74.1, 416.0], [74.2, 416.0], [74.3, 416.0], [74.4, 417.0], [74.5, 417.0], [74.6, 418.0], [74.7, 418.0], [74.8, 419.0], [74.9, 419.0], [75.0, 419.0], [75.1, 420.0], [75.2, 420.0], [75.3, 420.0], [75.4, 421.0], [75.5, 421.0], [75.6, 421.0], [75.7, 422.0], [75.8, 422.0], [75.9, 422.0], [76.0, 423.0], [76.1, 423.0], [76.2, 424.0], [76.3, 424.0], [76.4, 424.0], [76.5, 425.0], [76.6, 425.0], [76.7, 426.0], [76.8, 426.0], [76.9, 427.0], [77.0, 427.0], [77.1, 427.0], [77.2, 428.0], [77.3, 428.0], [77.4, 429.0], [77.5, 429.0], [77.6, 429.0], [77.7, 430.0], [77.8, 430.0], [77.9, 431.0], [78.0, 431.0], [78.1, 431.0], [78.2, 432.0], [78.3, 432.0], [78.4, 433.0], [78.5, 433.0], [78.6, 433.0], [78.7, 434.0], [78.8, 434.0], [78.9, 435.0], [79.0, 435.0], [79.1, 436.0], [79.2, 436.0], [79.3, 436.0], [79.4, 437.0], [79.5, 437.0], [79.6, 437.0], [79.7, 438.0], [79.8, 438.0], [79.9, 439.0], [80.0, 440.0], [80.1, 440.0], [80.2, 440.0], [80.3, 441.0], [80.4, 441.0], [80.5, 442.0], [80.6, 442.0], [80.7, 443.0], [80.8, 443.0], [80.9, 444.0], [81.0, 444.0], [81.1, 445.0], [81.2, 445.0], [81.3, 446.0], [81.4, 447.0], [81.5, 447.0], [81.6, 448.0], [81.7, 448.0], [81.8, 449.0], [81.9, 449.0], [82.0, 450.0], [82.1, 450.0], [82.2, 451.0], [82.3, 451.0], [82.4, 452.0], [82.5, 452.0], [82.6, 453.0], [82.7, 453.0], [82.8, 454.0], [82.9, 454.0], [83.0, 455.0], [83.1, 455.0], [83.2, 455.0], [83.3, 456.0], [83.4, 456.0], [83.5, 457.0], [83.6, 457.0], [83.7, 457.0], [83.8, 458.0], [83.9, 459.0], [84.0, 459.0], [84.1, 459.0], [84.2, 460.0], [84.3, 460.0], [84.4, 461.0], [84.5, 461.0], [84.6, 462.0], [84.7, 462.0], [84.8, 463.0], [84.9, 463.0], [85.0, 464.0], [85.1, 465.0], [85.2, 465.0], [85.3, 466.0], [85.4, 466.0], [85.5, 467.0], [85.6, 468.0], [85.7, 468.0], [85.8, 469.0], [85.9, 470.0], [86.0, 470.0], [86.1, 471.0], [86.2, 472.0], [86.3, 472.0], [86.4, 473.0], [86.5, 474.0], [86.6, 474.0], [86.7, 475.0], [86.8, 475.0], [86.9, 476.0], [87.0, 477.0], [87.1, 477.0], [87.2, 478.0], [87.3, 478.0], [87.4, 479.0], [87.5, 479.0], [87.6, 479.0], [87.7, 480.0], [87.8, 480.0], [87.9, 481.0], [88.0, 482.0], [88.1, 482.0], [88.2, 483.0], [88.3, 483.0], [88.4, 483.0], [88.5, 484.0], [88.6, 485.0], [88.7, 485.0], [88.8, 486.0], [88.9, 486.0], [89.0, 487.0], [89.1, 488.0], [89.2, 488.0], [89.3, 489.0], [89.4, 490.0], [89.5, 491.0], [89.6, 491.0], [89.7, 492.0], [89.8, 493.0], [89.9, 494.0], [90.0, 494.0], [90.1, 495.0], [90.2, 496.0], [90.3, 496.0], [90.4, 497.0], [90.5, 498.0], [90.6, 498.0], [90.7, 499.0], [90.8, 500.0], [90.9, 501.0], [91.0, 502.0], [91.1, 503.0], [91.2, 504.0], [91.3, 505.0], [91.4, 505.0], [91.5, 506.0], [91.6, 507.0], [91.7, 508.0], [91.8, 509.0], [91.9, 510.0], [92.0, 511.0], [92.1, 512.0], [92.2, 513.0], [92.3, 514.0], [92.4, 515.0], [92.5, 516.0], [92.6, 517.0], [92.7, 518.0], [92.8, 519.0], [92.9, 520.0], [93.0, 521.0], [93.1, 521.0], [93.2, 522.0], [93.3, 523.0], [93.4, 524.0], [93.5, 525.0], [93.6, 526.0], [93.7, 527.0], [93.8, 528.0], [93.9, 529.0], [94.0, 530.0], [94.1, 531.0], [94.2, 533.0], [94.3, 535.0], [94.4, 536.0], [94.5, 537.0], [94.6, 539.0], [94.7, 540.0], [94.8, 542.0], [94.9, 544.0], [95.0, 544.0], [95.1, 546.0], [95.2, 547.0], [95.3, 549.0], [95.4, 550.0], [95.5, 552.0], [95.6, 553.0], [95.7, 555.0], [95.8, 557.0], [95.9, 558.0], [96.0, 561.0], [96.1, 563.0], [96.2, 565.0], [96.3, 566.0], [96.4, 569.0], [96.5, 571.0], [96.6, 572.0], [96.7, 574.0], [96.8, 577.0], [96.9, 579.0], [97.0, 582.0], [97.1, 584.0], [97.2, 586.0], [97.3, 588.0], [97.4, 591.0], [97.5, 594.0], [97.6, 596.0], [97.7, 601.0], [97.8, 603.0], [97.9, 607.0], [98.0, 613.0], [98.1, 616.0], [98.2, 619.0], [98.3, 621.0], [98.4, 624.0], [98.5, 629.0], [98.6, 634.0], [98.7, 639.0], [98.8, 648.0], [98.9, 657.0], [99.0, 664.0], [99.1, 680.0], [99.2, 694.0], [99.3, 706.0], [99.4, 720.0], [99.5, 739.0], [99.6, 791.0], [99.7, 8903.0], [99.8, 8988.0], [99.9, 9058.0], [100.0, 9108.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 3.0, "minX": 0.0, "maxY": 5617.0, "series": [{"data": [[0.0, 194.0], [8900.0, 18.0], [9000.0, 26.0], [8800.0, 3.0], [9100.0, 3.0], [600.0, 241.0], [700.0, 63.0], [200.0, 3648.0], [800.0, 4.0], [300.0, 5617.0], [400.0, 3177.0], [100.0, 1353.0], [500.0, 1073.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 9100.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 50.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 14008.0, "series": [{"data": [[0.0, 14008.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 1362.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 50.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 44.99211356466882, "minX": 1.79686824E12, "maxY": 50.0, "series": [{"data": [[1.79686836E12, 49.628415300546415], [1.79686824E12, 44.99211356466882], [1.7968683E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686836E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 63.78260869565217, "minX": 1.0, "maxY": 479.1363636363636, "series": [{"data": [[2.0, 380.0], [3.0, 383.0], [4.0, 380.0], [5.0, 381.0], [6.0, 385.0], [7.0, 379.0], [8.0, 63.78260869565217], [9.0, 88.90476190476193], [10.0, 94.19230769230768], [11.0, 84.3157894736842], [12.0, 134.39285714285714], [13.0, 122.99999999999999], [14.0, 126.0], [15.0, 140.4090909090909], [16.0, 120.37931034482759], [17.0, 116.85714285714288], [18.0, 118.50000000000001], [19.0, 159.16000000000003], [20.0, 201.16], [21.0, 180.47826086956525], [22.0, 167.17241379310343], [23.0, 160.3333333333333], [24.0, 140.84210526315792], [25.0, 187.09523809523805], [26.0, 228.31818181818184], [27.0, 216.67857142857142], [28.0, 237.33333333333331], [29.0, 223.34375000000003], [30.0, 197.18749999999997], [31.0, 206.6], [32.0, 261.6153846153847], [33.0, 237.32142857142856], [34.0, 270.157894736842], [35.0, 349.91304347826093], [36.0, 287.96666666666664], [37.0, 262.74074074074076], [38.0, 258.3571428571429], [39.0, 277.65517241379314], [40.0, 274.84615384615387], [41.0, 344.82352941176464], [42.0, 390.8148148148149], [43.0, 355.69230769230774], [44.0, 421.3333333333333], [45.0, 437.6785714285715], [46.0, 384.7727272727273], [47.0, 398.6190476190476], [48.0, 454.94736842105254], [49.0, 479.1363636363636], [50.0, 383.4052096392246], [1.0, 379.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.47931258106344, 372.92613488975365]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 9607.5, "minX": 1.79686824E12, "maxY": 1049233.1833333333, "series": [{"data": [[1.79686836E12, 449556.76666666666], [1.79686824E12, 605682.3666666667], [1.7968683E12, 1049233.1833333333]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79686836E12, 9607.5], [1.79686824E12, 12944.166666666666], [1.7968683E12, 22423.333333333332]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686836E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 348.3848580441637, "minX": 1.79686824E12, "maxY": 448.92592592592496, "series": [{"data": [[1.79686836E12, 448.92592592592496], [1.79686824E12, 348.3848580441637], [1.7968683E12, 354.53004682622316]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686836E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 348.36345200540717, "minX": 1.79686824E12, "maxY": 448.9216757741338, "series": [{"data": [[1.79686836E12, 448.9216757741338], [1.79686824E12, 348.36345200540717], [1.7968683E12, 354.5214620187317]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686836E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79686824E12, "maxY": 2.298557908967997, "series": [{"data": [[1.79686836E12, 0.0], [1.79686824E12, 2.298557908967997], [1.7968683E12, 1.4915452653485888]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686836E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 26.0, "minX": 1.79686824E12, "maxY": 9108.0, "series": [{"data": [[1.79686836E12, 9108.0], [1.79686824E12, 764.0], [1.7968683E12, 826.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79686836E12, 493.5], [1.79686824E12, 496.0], [1.7968683E12, 494.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79686836E12, 8985.1], [1.79686824E12, 643.0], [1.7968683E12, 664.329999999999]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79686836E12, 560.25], [1.79686824E12, 541.0500000000002], [1.7968683E12, 535.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79686836E12, 39.0], [1.79686824E12, 26.0], [1.7968683E12, 99.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79686836E12, 314.5], [1.79686824E12, 347.0], [1.7968683E12, 337.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686836E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 64.0, "minX": 36.0, "maxY": 526.0, "series": [{"data": [[36.0, 336.0], [79.0, 498.0], [86.0, 64.0], [90.0, 353.5], [91.0, 477.0], [99.0, 479.0], [98.0, 483.0], [103.0, 467.0], [106.0, 375.5], [107.0, 526.0], [110.0, 449.0], [109.0, 339.0], [108.0, 444.0], [115.0, 275.5], [113.0, 404.0], [112.0, 464.5], [119.0, 350.0], [117.0, 411.5], [118.0, 396.0], [116.0, 426.0], [120.0, 376.5], [122.0, 387.0], [121.0, 429.0], [126.0, 261.0], [127.0, 382.0], [125.0, 358.0], [129.0, 354.0], [130.0, 367.0], [128.0, 355.5], [135.0, 354.0], [132.0, 346.5], [133.0, 364.0], [137.0, 284.5], [142.0, 357.5], [141.0, 352.0], [138.0, 298.0], [136.0, 331.0], [139.0, 338.0], [143.0, 299.0], [150.0, 334.0], [144.0, 337.5], [148.0, 300.0], [151.0, 287.0], [147.0, 196.0], [155.0, 321.5], [159.0, 312.0], [152.0, 304.0], [156.0, 274.5], [154.0, 398.5], [157.0, 302.0], [158.0, 327.0], [153.0, 355.5], [161.0, 299.0], [162.0, 291.5], [167.0, 324.0], [160.0, 293.0], [163.0, 247.0], [164.0, 296.0], [172.0, 295.5], [175.0, 264.0], [170.0, 296.0], [168.0, 272.0], [176.0, 224.0], [185.0, 218.0], [184.0, 217.0], [186.0, 253.5], [204.0, 247.0], [213.0, 187.0], [234.0, 244.0], [239.0, 211.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 239.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 64.0, "minX": 36.0, "maxY": 526.0, "series": [{"data": [[36.0, 336.0], [79.0, 498.0], [86.0, 64.0], [90.0, 353.5], [91.0, 477.0], [99.0, 479.0], [98.0, 483.0], [103.0, 467.0], [106.0, 375.5], [107.0, 526.0], [110.0, 449.0], [109.0, 339.0], [108.0, 444.0], [115.0, 275.5], [113.0, 403.5], [112.0, 464.5], [119.0, 350.0], [117.0, 411.5], [118.0, 396.0], [116.0, 426.0], [120.0, 376.5], [122.0, 387.0], [121.0, 429.0], [126.0, 261.0], [127.0, 382.0], [125.0, 358.0], [129.0, 354.0], [130.0, 367.0], [128.0, 355.5], [135.0, 354.0], [132.0, 346.5], [133.0, 364.0], [137.0, 284.5], [142.0, 357.5], [141.0, 352.0], [138.0, 298.0], [136.0, 331.0], [139.0, 338.0], [143.0, 299.0], [150.0, 334.0], [144.0, 337.5], [148.0, 300.0], [151.0, 287.0], [147.0, 196.0], [155.0, 321.5], [159.0, 312.0], [152.0, 304.0], [156.0, 274.5], [154.0, 398.0], [157.0, 302.0], [158.0, 327.0], [153.0, 355.5], [161.0, 299.0], [162.0, 291.5], [167.0, 324.0], [160.0, 293.0], [163.0, 247.0], [164.0, 296.0], [172.0, 295.5], [175.0, 264.0], [170.0, 296.0], [168.0, 272.0], [176.0, 224.0], [185.0, 218.0], [184.0, 217.0], [186.0, 253.5], [204.0, 247.0], [213.0, 187.0], [234.0, 244.0], [239.0, 211.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 239.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 54.06666666666667, "minX": 1.79686824E12, "maxY": 128.13333333333333, "series": [{"data": [[1.79686836E12, 54.06666666666667], [1.79686824E12, 74.8], [1.7968683E12, 128.13333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686836E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 54.9, "minX": 1.79686824E12, "maxY": 128.13333333333333, "series": [{"data": [[1.79686836E12, 54.9], [1.79686824E12, 73.96666666666667], [1.7968683E12, 128.13333333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686836E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 54.9, "minX": 1.79686824E12, "maxY": 128.13333333333333, "series": [{"data": [[1.79686836E12, 54.9], [1.79686824E12, 73.96666666666667], [1.7968683E12, 128.13333333333333]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686836E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 54.9, "minX": 1.79686824E12, "maxY": 128.13333333333333, "series": [{"data": [[1.79686836E12, 54.9], [1.79686824E12, 73.96666666666667], [1.7968683E12, 128.13333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686836E12, "title": "Total Transactions Per Second"}},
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

